import { Link } from 'react-router-dom'
import { Play, ChevronRight, Shield, RefreshCw, Truck, Award } from 'lucide-react'
import { ProductCard } from '../../components/storefront/ProductCard'
import { DecorAdvisor } from '../../components/ai/DecorAdvisor'
import type { Product } from '../../types'

// ── Mock data (thay bằng React Query + Firestore) ─────────────────
const FEATURED: Product[] = [
  {
    id: '1', slug: 'nem-latex-tu-nhien-premium',
    name: 'Nệm Latex Tự Nhiên Premium',
    description: 'Latex thiên nhiên 100% Dunlop, thoáng khí vượt trội, phù hợp người đau lưng.',
    category: 'nem', images: [], price: 12_500_000, originalPrice: 17_000_000,
    rating: 4.9, reviewCount: 128, badge: 'ban-chay',
    hardness: ['vua', 'cung-vua'], sizes: ['160x200', '180x200', '200x200'],
    material: 'latex', inStock: true,
    specs: { 'Độ dày': '20 cm', 'Chứng nhận': 'OEKO-TEX®' },
  },
  {
    id: '2', slug: 'toper-memory-foam-cao-cap',
    name: 'Topper Memory Foam Cao Cấp',
    description: 'Cảm giác khách sạn 5 sao ngay tại phòng ngủ của bạn.',
    category: 'toper', images: [], price: 3_200_000, originalPrice: 4_500_000,
    rating: 4.8, reviewCount: 64, badge: 'moi',
    sizes: ['160x200', '180x200'], material: 'memory-foam', inStock: true, specs: {},
  },
  {
    id: '3', slug: 'bo-chan-ga-tencel-organic',
    name: 'Bộ Chăn Ga Tencel™ Organic',
    description: 'Sợi Tencel mát lạnh, kháng khuẩn tự nhiên, an toàn cho da nhạy cảm.',
    category: 'chan-ga', images: [], price: 1_890_000, originalPrice: 2_600_000,
    rating: 4.7, reviewCount: 89,
    sizes: ['160x200', '180x200', '200x200'], material: 'foam', inStock: true, specs: {},
  },
]

const STATS = [
  { value: '12+',    label: 'Năm sản xuất'     },
  { value: '10.000+', label: 'Khách hàng'      },
  { value: '100%',   label: 'Made in Vietnam'   },
  { value: '10 năm', label: 'Bảo hành'         },
]

const PERKS = [
  { icon: Shield,    label: 'Bảo hành 10 năm'     },
  { icon: RefreshCw, label: 'Đổi trả 100 ngày'     },
  { icon: Truck,     label: 'Giao hàng miễn phí'   },
  { icon: Award,     label: '100% Made in Vietnam' },
]

const AI_FEATURES = [
  {
    icon: '🛏️',
    title: 'Tư vấn AI cá nhân',
    desc:  'Chia sẻ tư thế ngủ và tình trạng sức khỏe — AI gợi ý sản phẩm phù hợp nhất.',
  },
  {
    icon: '🎨',
    title: 'AI phối màu phòng ngủ',
    desc:  'Upload ảnh phòng — AI gợi ý màu chăn ga hài hòa với không gian của bạn.',
  },
  {
    icon: '📐',
    title: 'Đặt kích thước riêng',
    desc:  'Nhập số đo khung giường, nhận báo giá tự động và đặt nệm may đo ngay.',
  },
]

export function HomePage() {
  return (
    <div>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="bg-brand-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 flex flex-col items-center text-center">
          <p className="text-[10px] tracking-[0.2em] text-brand-400 uppercase mb-5">
            Trực tiếp từ xưởng Hưng Yên
          </p>

          <h1 className="text-4xl sm:text-5xl font-medium leading-tight max-w-xl mb-5">
            Giấc ngủ sang trọng —{' '}
            <span className="text-brand-400">không qua trung gian</span>
          </h1>

          <p className="text-sm text-brand-300 max-w-md leading-relaxed mb-8">
            Từ nhà máy đến tận phòng ngủ của bạn. Chất lượng Luxury Minimalist,
            giá D2C thực sự — tiết kiệm 30–40% so với kênh đại lý.
          </p>

          <div className="flex flex-wrap gap-3 justify-center mb-14">
            <Link
              to="/danh-muc"
              className="bg-brand-400 text-white px-7 py-3 rounded-lg text-sm
                         hover:bg-brand-500 transition-colors font-medium"
            >
              Khám phá bộ sưu tập
            </Link>
            <button className="flex items-center gap-2 border border-brand-700 text-brand-300
                               px-7 py-3 rounded-lg text-sm hover:bg-brand-800 transition-colors">
              <Play className="w-3.5 h-3.5" />
              Xem video xưởng
            </button>
          </div>

          {/* Stats */}
          <div className="flex divide-x divide-brand-800 border border-brand-800 rounded-xl overflow-hidden">
            {STATS.map((s) => (
              <div key={s.label} className="px-8 py-4 text-center">
                <p className="text-xl font-medium text-brand-100">{s.value}</p>
                <p className="text-[10px] text-brand-400 mt-0.5 tracking-wide">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Video placeholder */}
          <div className="mt-10 w-full max-w-2xl h-52 bg-brand-800 rounded-2xl border
                          border-brand-700 flex items-center justify-center gap-4">
            <button className="w-12 h-12 rounded-full border border-brand-400 flex items-center
                               justify-center hover:bg-brand-700 transition-colors">
              <Play className="w-5 h-5 text-brand-400 ml-0.5" />
            </button>
            <span className="text-xs text-brand-500 tracking-wider">
              VIDEO CINEMATIC — XƯỞNG SẢN XUẤT HƯNG YÊN
            </span>
          </div>
        </div>
      </section>

      {/* ── Perks bar ──────────────────────────────────────────── */}
      <section className="border-b border-brand-100 bg-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {PERKS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5 justify-center sm:justify-start">
                <Icon className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <span className="text-xs text-brand-600">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured products ──────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="section-eye">Bộ sưu tập nổi bật</p>
            <h2 className="section-title">Tinh hoa từ từng đường chỉ</h2>
            <p className="text-sm text-brand-400 mt-1.5">
              Nệm, chăn ga, topper — tất cả từ một xưởng. Không qua đại lý.
            </p>
          </div>
          <Link
            to="/danh-muc"
            className="hidden sm:flex items-center gap-1 text-sm text-brand-500
                       hover:text-brand-800 transition-colors"
          >
            Xem tất cả <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURED.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Link
            to="/danh-muc"
            className="text-sm text-brand-500 border border-brand-200 px-5 py-2.5
                       rounded-lg hover:bg-brand-50 transition-colors inline-block"
          >
            Xem tất cả sản phẩm
          </Link>
        </div>
      </section>

      {/* ── AI Features ────────────────────────────────────────── */}
      <section className="bg-brand-50 border-y border-brand-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="text-center mb-10">
            <p className="section-eye">Tính năng AI độc quyền</p>
            <h2 className="section-title">Trải nghiệm thông minh hơn</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
            {AI_FEATURES.map((f) => (
              <div key={f.title} className="card p-5">
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="text-sm font-medium text-brand-900 mb-2">{f.title}</h3>
                <p className="text-xs text-brand-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Decor Advisor demo */}
          <div className="card p-6 max-w-2xl mx-auto">
            <DecorAdvisor />
          </div>
        </div>
      </section>

      {/* ── Factory section ────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image placeholder */}
          <div className="h-72 bg-brand-100 rounded-2xl flex items-center justify-center
                          text-brand-300 text-sm border border-brand-200">
            [Ảnh / Video xưởng sản xuất Hưng Yên]
          </div>

          <div>
            <p className="section-eye">Câu chuyện thương hiệu</p>
            <h2 className="section-title mt-2 mb-4">
              Sinh ra tại xưởng —<br />đến thẳng tay bạn
            </h2>
            <p className="text-sm text-brand-500 leading-relaxed mb-6">
              Mỗi chiếc nệm được may và đóng gói ngay tại xưởng Hưng Yên,
              không qua kho trung gian. Bạn trả tiền cho chất lượng —
              không phải cho hoa hồng đại lý.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {['ISO 9001', '100% Made in Vietnam', 'Bảo hành 10 năm', 'Đổi trả 100 ngày'].map((t) => (
                <span key={t}
                      className="text-xs px-3 py-1.5 border border-brand-200 rounded-full
                                 text-brand-600">
                  {t}
                </span>
              ))}
            </div>

            <Link
              to="/xuong-san-xuat"
              className="inline-flex items-center gap-1.5 text-sm text-brand-700
                         hover:text-brand-900 transition-colors font-medium"
            >
              Tham quan xưởng sản xuất <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA banner ─────────────────────────────────────────── */}
      <section className="bg-brand-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 text-center">
          <h2 className="text-2xl font-medium text-white mb-3">
            Nệm may theo kích thước riêng của bạn
          </h2>
          <p className="text-sm text-brand-300 mb-7 max-w-md mx-auto">
            Nhập số đo khung giường — nhận báo giá tự động và đặt hàng ngay.
            Sản xuất trong 7–10 ngày làm việc.
          </p>
          <Link
            to="/ca-nhan-hoa"
            className="bg-brand-400 text-white px-8 py-3.5 rounded-lg text-sm
                       hover:bg-brand-500 transition-colors font-medium inline-block"
          >
            Tạo đơn hàng cá nhân hóa
          </Link>
        </div>
      </section>
    </div>
  )
}
