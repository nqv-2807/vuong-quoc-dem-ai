import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Star, ShoppingBag, Heart, Shield, Truck, RefreshCw, ChevronRight } from 'lucide-react'
import { useStore } from '../../store/useStore'
import { formatPrice, discountPercent, cn, HARDNESS_LABELS, HARDNESS_DESC } from '../../lib/utils'
import type { Product, HardnessLevel } from '../../types'

// ── Mock (thay bằng useQuery + Firestore) ──────────────────────────
const PRODUCT: Product = {
  id: '1', slug: 'nem-latex-tu-nhien-premium',
  name: 'Nệm Latex Tự Nhiên Premium 100%',
  description: 'Latex thiên nhiên 100% công nghệ Dunlop, thoáng khí vượt trội, kháng khuẩn tự nhiên. Phù hợp mọi tư thế ngủ, đặc biệt hiệu quả cho người đau lưng và thoát vị đĩa đệm.',
  category: 'nem', images: [],
  price: 12_500_000, originalPrice: 17_000_000,
  rating: 4.9, reviewCount: 128, badge: 'ban-chay',
  hardness: ['vua', 'cung-vua', 'cung'],
  sizes: ['160x200', '180x200', '200x200', 'Kích thước riêng'],
  material: 'latex', inStock: true,
  specs: {
    'Chất liệu lõi':   'Latex thiên nhiên 100% Dunlop',
    'Độ dày':          '20 cm (latex 10cm + đệm bọc)',
    'Mật độ':          '75 kg/m³',
    'Vỏ bọc':          'Tencel™ kháng khuẩn, tháo giặt được',
    'Sản xuất tại':    'Xưởng Hưng Yên, Việt Nam',
    'Chứng nhận':      'OEKO-TEX® Standard 100',
    'Bảo hành':        '10 năm chính hãng',
    'Đổi trả':         '100 ngày không cần lý do',
  },
}

const REVIEWS = [
  { id:'1', userName:'Nguyễn Thị Hoa', rating:5, createdAt: new Date('2025-05-12'),
    content:'Mua cho chồng bị thoát vị đĩa đệm, dùng 2 tháng thấy rõ hiệu quả. Nệm không bị lún, thoáng khí tốt. Giao hàng nhanh hơn dự kiến.', verified:true },
  { id:'2', userName:'Trần Minh Khoa', rating:5, createdAt: new Date('2025-04-28'),
    content:'Giá bằng 60% so với ngoài thị trường mà chất lượng không kém. Mua thẳng xưởng thật sự đáng đồng tiền. Sẽ giới thiệu cho bạn bè.', verified:true },
  { id:'3', userName:'Lê Thị Mai', rating:4, createdAt: new Date('2025-04-10'),
    content:'Nệm rất êm và thoáng. Mình ngủ nghiêng thấy vai không bị đau nữa. Trừ 1 sao vì giao hàng hơi lâu nhưng được báo trước.', verified:false },
]

const THUMBS = ['Tổng thể', 'Lớp cắt', 'Chất liệu', 'Video']

export function ProductDetailPage() {
  useParams()
  const { addItem, addToast } = useStore()

  const [activeThumb, setActiveThumb] = useState(0)
  const [selectedSize, setSelectedSize]     = useState(PRODUCT.sizes[1])
  const [selectedHardness, setSelectedHardness] = useState<HardnessLevel>(
    (PRODUCT.hardness?.[0] ?? 'vua') as HardnessLevel,
  )
  const [qty, setQty]       = useState(1)
  const [tab, setTab]       = useState<'desc' | 'specs' | 'reviews'>('desc')

  const discount = PRODUCT.originalPrice
    ? discountPercent(PRODUCT.originalPrice, PRODUCT.price)
    : 0

  const handleAddToCart = () => {
    addItem({
      productId: PRODUCT.id,
      name:      PRODUCT.name,
      price:     PRODUCT.price,
      quantity:  qty,
      size:      selectedSize,
      hardness:  selectedHardness,
      image:     PRODUCT.images[0],
    })
    addToast({ type: 'success', message: 'Đã thêm vào giỏ hàng!' })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-brand-400 mb-6">
        <Link to="/" className="hover:text-brand-700 transition-colors">Trang chủ</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to="/danh-muc" className="hover:text-brand-700 transition-colors">Nệm</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-brand-700">{PRODUCT.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* ── Gallery ──────────────────────────────────────────── */}
        <div>
          {/* Main image */}
          <div className="bg-brand-100 rounded-2xl aspect-[4/3] flex items-center
                          justify-center mb-3 overflow-hidden border border-brand-200">
            {PRODUCT.images[activeThumb] ? (
              <img src={PRODUCT.images[activeThumb]} alt={PRODUCT.name}
                   className="w-full h-full object-cover" />
            ) : (
              <span className="text-brand-300 text-sm">[{THUMBS[activeThumb]}]</span>
            )}
          </div>

          {/* Thumbnails */}
          <div className="flex gap-2">
            {THUMBS.map((t, i) => (
              <button
                key={t}
                onClick={() => setActiveThumb(i)}
                className={cn(
                  'flex-1 h-16 bg-brand-100 rounded-xl border text-xs text-brand-400',
                  'transition-colors hover:border-brand-400',
                  activeThumb === i
                    ? 'border-brand-700 text-brand-700'
                    : 'border-brand-200',
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* ── Info ─────────────────────────────────────────────── */}
        <div>
          <p className="section-eye mb-2">Dòng Premium — Latex Tự Nhiên</p>
          <h1 className="text-2xl font-medium text-brand-900 leading-tight mb-3">
            {PRODUCT.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={cn(
                  'w-3.5 h-3.5',
                  i < Math.round(PRODUCT.rating)
                    ? 'fill-brand-400 text-brand-400'
                    : 'text-brand-200',
                )} />
              ))}
            </div>
            <span className="text-xs text-brand-500">
              {PRODUCT.rating} · {PRODUCT.reviewCount} đánh giá
            </span>
            <span className="text-xs bg-brand-100 text-brand-600 px-2 py-0.5 rounded">
              Đã xác minh
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-1">
            <span className="text-3xl font-medium text-brand-900">
              {formatPrice(PRODUCT.price)}
            </span>
            {PRODUCT.originalPrice && (
              <span className="text-sm text-brand-400 line-through">
                {formatPrice(PRODUCT.originalPrice)}
              </span>
            )}
            {discount > 0 && (
              <span className="text-xs bg-red-50 text-red-600 px-2 py-0.5 rounded font-medium">
                Tiết kiệm {discount}%
              </span>
            )}
          </div>
          <p className="text-xs text-brand-400 mb-5">
            Sản xuất trực tiếp tại xưởng Hưng Yên · Giao nhanh 3–5 ngày
          </p>

          {/* Size */}
          <div className="mb-4">
            <p className="text-xs font-medium text-brand-600 uppercase tracking-wider mb-2">
              Kích thước
            </p>
            <div className="flex flex-wrap gap-2">
              {PRODUCT.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={cn(
                    'text-xs px-3 py-2 rounded-lg border transition-colors',
                    selectedSize === s
                      ? 'bg-brand-900 text-white border-brand-900'
                      : 'border-brand-200 text-brand-700 hover:border-brand-400',
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Hardness */}
          {PRODUCT.hardness && (
            <div className="mb-5">
              <p className="text-xs font-medium text-brand-600 uppercase tracking-wider mb-2">
                Độ cứng
              </p>
              <div className="flex flex-wrap gap-2">
                {PRODUCT.hardness.map((h) => (
                  <button
                    key={h}
                    onClick={() => setSelectedHardness(h)}
                    className={cn(
                      'text-left px-3 py-2 rounded-lg border transition-colors',
                      selectedHardness === h
                        ? 'bg-brand-100 border-brand-500'
                        : 'border-brand-200 hover:border-brand-400',
                    )}
                  >
                    <p className="text-xs font-medium text-brand-900">{HARDNESS_LABELS[h]}</p>
                    <p className="text-[10px] text-brand-400">{HARDNESS_DESC[h]}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Qty + CTA */}
          <div className="flex items-center gap-3 mb-5">
            {/* Qty */}
            <div className="flex items-center border border-brand-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-9 h-10 flex items-center justify-center text-brand-600
                           hover:bg-brand-50 transition-colors text-lg font-light"
                aria-label="Giảm số lượng"
              >−</button>
              <span className="w-10 text-center text-sm font-medium text-brand-900">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="w-9 h-10 flex items-center justify-center text-brand-600
                           hover:bg-brand-50 transition-colors text-lg font-light"
                aria-label="Tăng số lượng"
              >+</button>
            </div>

            {/* Add to cart */}
            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 bg-brand-900 text-white
                         py-2.5 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Thêm vào giỏ hàng
            </button>

            {/* Wishlist */}
            <button
              className="w-10 h-10 border border-brand-200 rounded-lg flex items-center
                         justify-center hover:bg-brand-50 transition-colors text-brand-500"
              aria-label="Thêm vào yêu thích"
            >
              <Heart className="w-4 h-4" />
            </button>
          </div>

          {/* Perks */}
          <div className="space-y-2.5 py-4 border-t border-brand-100">
            {[
              { icon: Shield,    text: 'Bảo hành chính hãng 10 năm' },
              { icon: RefreshCw, text: 'Đổi trả miễn phí trong 100 ngày' },
              { icon: Truck,     text: 'Giao hàng miễn phí toàn quốc' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2.5 text-xs text-brand-500">
                <Icon className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tabs: mô tả / thông số / đánh giá ─────────────────── */}
      <div className="mt-12 border-t border-brand-100 pt-8">
        <div className="flex gap-1 mb-8 border-b border-brand-100">
          {([
            ['desc',    'Mô tả sản phẩm'],
            ['specs',   'Thông số kỹ thuật'],
            ['reviews', `Đánh giá (${PRODUCT.reviewCount})`],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={cn(
                'text-sm px-4 py-2.5 border-b-2 transition-colors',
                tab === key
                  ? 'border-brand-900 text-brand-900 font-medium'
                  : 'border-transparent text-brand-400 hover:text-brand-700',
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Description */}
        {tab === 'desc' && (
          <p className="text-sm text-brand-600 leading-relaxed max-w-2xl">
            {PRODUCT.description}
          </p>
        )}

        {/* Specs */}
        {tab === 'specs' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
            {Object.entries(PRODUCT.specs).map(([k, v]) => (
              <div key={k} className="bg-brand-50 rounded-xl px-4 py-3">
                <p className="text-[10px] text-brand-400 uppercase tracking-wider mb-1">{k}</p>
                <p className="text-sm font-medium text-brand-800">{v}</p>
              </div>
            ))}
          </div>
        )}

        {/* Reviews */}
        {tab === 'reviews' && (
          <div className="space-y-4 max-w-2xl">
            {REVIEWS.map((r) => (
              <div key={r.id} className="card p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-sm font-medium text-brand-900">{r.userName}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={cn(
                            'w-3 h-3',
                            i < r.rating ? 'fill-brand-400 text-brand-400' : 'text-brand-200',
                          )} />
                        ))}
                      </div>
                      {r.verified && (
                        <span className="text-[10px] bg-brand-100 text-brand-500 px-1.5 py-0.5 rounded">
                          Đã xác minh
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="text-xs text-brand-400">
                    {r.createdAt.toLocaleDateString('vi-VN')}
                  </span>
                </div>
                <p className="text-sm text-brand-600 leading-relaxed">{r.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
