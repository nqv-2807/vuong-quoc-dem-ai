import { useState, useMemo } from 'react'
import { Sparkles } from 'lucide-react'
import { useStore } from '../../store/useStore'
import { formatPrice, cn, HARDNESS_LABELS, HARDNESS_DESC } from '../../lib/utils'
import type { HardnessLevel, MaterialType } from '../../types'

const PRODUCT_TYPES = [
  { value: 'nem',     label: 'Nệm',    icon: '🛏️', desc: 'Latex, foam, lò xo' },
  { value: 'toper',   label: 'Topper', icon: '🎯', desc: 'Bổ sung êm ái' },
  { value: 'chan-ga', label: 'Chăn ga',icon: '🌿', desc: 'Vỏ chăn, ga trải' },
] as const

const MATERIALS: { value: MaterialType; label: string; desc: string; extra: number }[] = [
  { value:'latex',       label:'Latex Tự Nhiên 100%', desc:'Dunlop latex, kháng khuẩn, bền 15–20 năm', extra:4_200_000 },
  { value:'memory-foam', label:'Memory Foam Cao Cấp',  desc:'Ôm cơ thể, giảm điểm áp lực', extra:2_800_000 },
  { value:'foam',        label:'Foam Thông Thường',    desc:'Thoáng khí, phù hợp khí hậu VN', extra:1_200_000 },
  { value:'lo-xo',       label:'Lò Xo Túi Bonnell',   desc:'Nâng đỡ cao, người nặng cân', extra:1_800_000 },
]

const HARDNESS_LIST: HardnessLevel[] = ['mem', 'vua', 'cung-vua', 'cung']

const BASE_PRICE    = 6_000_000
const CUSTOM_FEE    = 500_000
const STD_SIZES     = ['160x200', '180x200', '200x200']

function calcPrice(mat: MaterialType, w: number, l: number, isCustom: boolean): number {
  const matExtra = MATERIALS.find((m) => m.value === mat)?.extra ?? 0
  const sizeMultiplier = (w * l) / (180 * 200)
  return Math.round((BASE_PRICE + matExtra) * sizeMultiplier + (isCustom ? CUSTOM_FEE : 0))
}

export function CustomOrderPage() {
  const { addItem, addToast } = useStore()

  const [productType, setProductType] = useState<'nem' | 'toper' | 'chan-ga'>('nem')
  const [width,     setWidth]     = useState(180)
  const [length,    setLength]    = useState(200)
  const [thickness, setThickness] = useState(20)
  const [hardness,  setHardness]  = useState<HardnessLevel>('vua')
  const [material,  setMaterial]  = useState<MaterialType>('latex')

  const isCustomSize = !STD_SIZES.includes(`${width}x${length}`)

  const estimated = useMemo(
    () => calcPrice(material, width, length, isCustomSize),
    [material, width, length, isCustomSize],
  )

  const matExtra = MATERIALS.find((m) => m.value === material)?.extra ?? 0

  const handleOrder = () => {
    addItem({
      productId: `custom-${Date.now()}`,
      name:      `${productType === 'nem' ? 'Nệm' : productType === 'toper' ? 'Topper' : 'Chăn ga'} custom ${width}x${length}cm — ${HARDNESS_LABELS[hardness]}`,
      price:     estimated,
      quantity:  1,
      size:      `${width}x${length}cm`,
      hardness,
      isCustom:  true,
    })
    addToast({ type: 'success', message: 'Đã thêm đơn cá nhân hóa vào giỏ hàng!' })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

      {/* Hero */}
      <div className="text-center mb-10">
        <p className="section-eye">Đặt hàng theo yêu cầu</p>
        <h1 className="text-3xl font-medium text-brand-900 mt-2 mb-3">
          Nệm may riêng — vừa khít khung giường của bạn
        </h1>
        <p className="text-sm text-brand-400 max-w-md mx-auto">
          Nhập số đo, chọn chất liệu — nhận báo giá ngay lập tức.
          Sản xuất trong 7–10 ngày làm việc.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">

        {/* ── Builder left ──────────────────────────────────────── */}
        <div className="flex-1 space-y-5">

          {/* Step 1 — Loại sản phẩm */}
          <div className="card p-5">
            <StepHeader n={1} title="Chọn loại sản phẩm" />
            <div className="grid grid-cols-3 gap-3">
              {PRODUCT_TYPES.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setProductType(t.value)}
                  className={cn(
                    'rounded-xl border p-4 text-center transition-colors',
                    productType === t.value
                      ? 'border-brand-700 bg-brand-50'
                      : 'border-brand-200 hover:border-brand-400',
                  )}
                >
                  <div className="text-2xl mb-2">{t.icon}</div>
                  <p className="text-sm font-medium text-brand-900">{t.label}</p>
                  <p className="text-[10px] text-brand-400 mt-0.5">{t.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2 — Kích thước */}
          <div className="card p-5">
            <StepHeader n={2} title="Nhập kích thước" sub="cm" />
            <div className="grid grid-cols-3 gap-4 mb-4">
              <DimField label="Chiều rộng" value={width}     onChange={setWidth}
                        hint="Thường: 120–220cm" min={100} max={250} />
              <DimField label="Chiều dài"  value={length}    onChange={setLength}
                        hint="Thường: 190–220cm" min={150} max={250} />
              <DimField label="Độ dày"     value={thickness} onChange={setThickness}
                        hint="Khuyến nghị: 18–25cm" min={10} max={30} />
            </div>

            {/* Size visual */}
            <div className="bg-brand-50 rounded-xl h-24 flex items-center justify-center
                            border border-brand-200 relative overflow-hidden">
              <div
                className="bg-brand-200 rounded-lg border-2 border-brand-400
                           flex items-center justify-center transition-all duration-300"
                style={{
                  width:  `${Math.min(80, (width / 250) * 100)}%`,
                  height: `${Math.min(70, (length / 250) * 100)}%`,
                }}
              >
                <span className="text-[10px] text-brand-600 font-medium">
                  {width} × {length} × {thickness} cm
                </span>
              </div>
              {isCustomSize && (
                <span className="absolute top-2 right-2 text-[10px] bg-brand-400 text-white
                                 px-2 py-0.5 rounded-full">
                  Kích thước riêng
                </span>
              )}
            </div>
          </div>

          {/* Step 3 — Độ cứng */}
          <div className="card p-5">
            <StepHeader n={3} title="Độ cứng phù hợp tư thế ngủ" />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
              {HARDNESS_LIST.map((h) => (
                <button
                  key={h}
                  onClick={() => setHardness(h)}
                  className={cn(
                    'rounded-xl border p-3 text-left transition-colors',
                    hardness === h
                      ? 'border-brand-700 bg-brand-50'
                      : 'border-brand-200 hover:border-brand-400',
                  )}
                >
                  <p className="text-sm font-medium text-brand-900">{HARDNESS_LABELS[h]}</p>
                  <p className="text-[10px] text-brand-400 mt-0.5">{HARDNESS_DESC[h]}</p>
                </button>
              ))}
            </div>

            {/* AI suggestion */}
            <div className="bg-brand-50 rounded-xl p-3 flex gap-2.5">
              <Sparkles className="w-4 h-4 text-brand-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] bg-brand-200 text-brand-600 px-1.5 py-0.5 rounded mr-1">
                  AI gợi ý
                </span>
                <span className="text-xs text-brand-600 leading-relaxed">
                  Với tư thế nằm ngửa, <strong>{HARDNESS_LABELS[hardness]}</strong> giúp
                  cột sống duy trì đường cong tự nhiên và giảm áp lực lên vai.
                </span>
              </div>
            </div>
          </div>

          {/* Step 4 — Chất liệu */}
          <div className="card p-5">
            <StepHeader n={4} title="Chọn chất liệu lõi" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MATERIALS.map((m) => (
                <button
                  key={m.value}
                  onClick={() => setMaterial(m.value)}
                  className={cn(
                    'rounded-xl border p-4 text-left transition-colors',
                    material === m.value
                      ? 'border-brand-700 bg-brand-50'
                      : 'border-brand-200 hover:border-brand-400',
                  )}
                >
                  <p className="text-sm font-medium text-brand-900 mb-1">{m.label}</p>
                  <p className="text-xs text-brand-400 leading-relaxed mb-2">{m.desc}</p>
                  <p className="text-xs font-medium text-brand-600">
                    + {formatPrice(m.extra)}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Quote sidebar ──────────────────────────────────────── */}
        <div className="lg:w-72 xl:w-80">
          <div className="bg-brand-900 rounded-2xl p-6 text-white sticky top-20">
            <p className="text-sm font-medium mb-5 pb-4 border-b border-brand-800">
              Báo giá tức thì
            </p>

            <div className="space-y-3 text-sm mb-5">
              <QuoteRow label="Loại sản phẩm"
                value={PRODUCT_TYPES.find((t) => t.value === productType)?.label ?? ''} />
              <QuoteRow label="Kích thước" value={`${width} × ${length} × ${thickness} cm`} />
              <QuoteRow label="Chất liệu"
                value={MATERIALS.find((m) => m.value === material)?.label ?? ''} />
              <QuoteRow label="Độ cứng" value={HARDNESS_LABELS[hardness]} />
            </div>

            <div className="border-t border-brand-800 pt-4 mb-5 space-y-2 text-xs">
              <QuoteRow label="Giá cơ bản"    value={formatPrice(BASE_PRICE)} sm />
              <QuoteRow label="Chất liệu"     value={`+ ${formatPrice(matExtra)}`} sm />
              {isCustomSize && (
                <QuoteRow label="Phí kích thước riêng" value={`+ ${formatPrice(CUSTOM_FEE)}`} sm />
              )}
            </div>

            <div className="border-t border-brand-800 pt-4 mb-2">
              <p className="text-xs text-brand-400 mb-1">Tổng cộng</p>
              <p className="text-3xl font-medium">{formatPrice(estimated)}</p>
            </div>
            <p className="text-[10px] text-brand-500 mb-5 leading-relaxed">
              Bao gồm VAT · Miễn phí giao hàng · Bảo hành 10 năm · Đổi trả 100 ngày
            </p>

            <button
              onClick={handleOrder}
              className="w-full bg-brand-400 text-white py-3 rounded-xl text-sm font-medium
                         hover:bg-brand-500 transition-colors mb-2"
            >
              Đặt hàng ngay
            </button>
            <button className="w-full border border-brand-700 text-brand-300 py-2.5 rounded-xl
                               text-sm hover:bg-brand-800 transition-colors">
              📞 Tư vấn trực tiếp
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Sub-components ────────────────────────────────────────────────
function StepHeader({ n, title, sub }: { n: number; title: string; sub?: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="w-6 h-6 bg-brand-900 text-white text-xs font-medium
                       rounded-full flex items-center justify-center flex-shrink-0">
        {n}
      </span>
      <span className="text-sm font-medium text-brand-900">{title}</span>
      {sub && <span className="text-xs text-brand-400 ml-auto">{sub}</span>}
    </div>
  )
}

function DimField({
  label, value, onChange, hint, min, max,
}: {
  label: string; value: number; onChange: (v: number) => void
  hint: string; min: number; max: number
}) {
  return (
    <div>
      <p className="text-xs text-brand-500 mb-1.5">{label}</p>
      <div className="flex items-center gap-1.5">
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full border border-brand-200 rounded-lg px-3 py-2 text-sm
                     text-brand-900 focus:outline-none focus:border-brand-400 bg-white"
        />
        <span className="text-xs text-brand-400 flex-shrink-0">cm</span>
      </div>
      <p className="text-[10px] text-brand-400 mt-1">{hint}</p>
    </div>
  )
}

function QuoteRow({ label, value, sm }: { label: string; value: string; sm?: boolean }) {
  return (
    <div className="flex justify-between gap-2">
      <span className={cn('text-brand-400', sm ? 'text-xs' : 'text-sm')}>{label}</span>
      <span className={cn('text-white text-right', sm ? 'text-xs' : 'text-sm')}>{value}</span>
    </div>
  )
}
