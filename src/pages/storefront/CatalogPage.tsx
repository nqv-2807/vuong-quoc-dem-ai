import { useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import { ProductCard } from '../../components/storefront/ProductCard'
import { ProductCardSkeleton } from '../../components/ui/Skeleton'
import { useStore } from '../../store/useStore'
import { cn, HARDNESS_LABELS } from '../../lib/utils'
import type { Product, ProductCategory, HardnessLevel } from '../../types'

// ── Mock products (thay bằng React Query + Firestore) ─────────────
const ALL_PRODUCTS: Product[] = [
  { id:'1', slug:'nem-latex-tu-nhien-premium', name:'Nệm Latex Tự Nhiên Premium',
    description:'Latex thiên nhiên 100% Dunlop, thoáng khí vượt trội, phù hợp người đau lưng.',
    category:'nem', images:[], price:12_500_000, originalPrice:17_000_000,
    rating:4.9, reviewCount:128, badge:'ban-chay', hardness:['vua','cung-vua'],
    sizes:['160x200','180x200','200x200'], material:'latex', inStock:true, specs:{} },
  { id:'2', slug:'nem-foam-ortho', name:'Nệm Foam Ortho Hỗ Trợ Cột Sống',
    description:'Độ cứng tối ưu cho người đau lưng mãn tính và thoát vị đĩa đệm.',
    category:'nem', images:[], price:8_900_000, originalPrice:11_000_000,
    rating:4.7, reviewCount:54, hardness:['cung-vua','cung'],
    sizes:['160x200','180x200'], material:'foam', inStock:true, specs:{} },
  { id:'3', slug:'nem-lo-xo-tui', name:'Nệm Lò Xo Túi Bonnell',
    description:'Độ nâng đỡ cao, thoáng khí, phù hợp người nặng cân.',
    category:'nem', images:[], price:6_500_000,
    rating:4.5, reviewCount:32, hardness:['cung'],
    sizes:['160x200','180x200','200x200'], material:'lo-xo', inStock:true, specs:{} },
  { id:'4', slug:'toper-memory-foam', name:'Topper Memory Foam Cao Cấp',
    description:'Cảm giác khách sạn 5 sao. Bổ sung lớp êm ái cho nệm hiện có.',
    category:'toper', images:[], price:3_200_000, originalPrice:4_500_000,
    rating:4.8, reviewCount:64, badge:'moi',
    sizes:['160x200','180x200'], material:'memory-foam', inStock:true, specs:{} },
  { id:'5', slug:'toper-latex-mong', name:'Topper Latex Mỏng 5cm',
    description:'Latex tự nhiên 5cm, thêm độ đàn hồi nhẹ nhàng cho nệm cứng.',
    category:'toper', images:[], price:2_100_000,
    rating:4.6, reviewCount:28,
    sizes:['160x200','180x200','200x200'], material:'latex', inStock:true, specs:{} },
  { id:'6', slug:'bo-chan-ga-tencel', name:'Bộ Chăn Ga Tencel™ Organic',
    description:'Sợi Tencel mát lạnh, kháng khuẩn tự nhiên, an toàn cho da nhạy cảm.',
    category:'chan-ga', images:[], price:1_890_000, originalPrice:2_600_000,
    rating:4.7, reviewCount:89,
    sizes:['160x200','180x200','200x200'], material:'foam', inStock:true, specs:{} },
  { id:'7', slug:'goi-latex-chuan-khach-san', name:'Gối Latex Chuẩn Khách Sạn',
    description:'Latex thiên nhiên 100%, kháng khuẩn, không xẹp sau thời gian dài sử dụng.',
    category:'phu-kien', images:[], price:890_000,
    rating:4.8, reviewCount:112, badge:'ban-chay',
    sizes:['standard'], material:'latex', inStock:true, specs:{} },
]

const CATEGORIES: { value: ProductCategory | 'all'; label: string }[] = [
  { value: 'all',      label: 'Tất cả' },
  { value: 'nem',      label: 'Nệm' },
  { value: 'toper',    label: 'Topper' },
  { value: 'chan-ga',  label: 'Chăn ga' },
  { value: 'phu-kien', label: 'Phụ kiện' },
]

const HARDNESS_OPTS: { value: HardnessLevel | 'all'; label: string }[] = [
  { value: 'all',      label: 'Tất cả' },
  { value: 'mem',      label: 'Mềm' },
  { value: 'vua',      label: 'Vừa phải' },
  { value: 'cung-vua', label: 'Cứng vừa' },
  { value: 'cung',     label: 'Cứng' },
]

const SORT_OPTS = [
  { value: 'popular',    label: 'Phổ biến nhất' },
  { value: 'newest',     label: 'Mới nhất' },
  { value: 'price-asc',  label: 'Giá tăng dần' },
  { value: 'price-desc', label: 'Giá giảm dần' },
] as const

export function CatalogPage() {
  const {
    category, hardness, sortBy,
    setCategory, setHardness, setSortBy, resetFilters,
  } = useStore()

  const [filterOpen, setFilterOpen] = useState(false)
  const [loading]   = useState(false)   // swap với React Query isLoading

  // ── Filter + sort ──────────────────────────────────────────────
  const filtered = ALL_PRODUCTS
    .filter((p) => category === 'all' || p.category === category)
    .filter((p) => hardness === 'all' || p.hardness?.includes(hardness as HardnessLevel))
    .sort((a, b) => {
      if (sortBy === 'price-asc')  return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      if (sortBy === 'newest')     return b.id.localeCompare(a.id)
      return b.reviewCount - a.reviewCount   // popular
    })

  const hasFilter = category !== 'all' || hardness !== 'all'

  // ── Filter panel (shared mobile + desktop) ─────────────────────
  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <p className="text-xs font-medium text-brand-700 uppercase tracking-wider mb-3">
          Danh mục
        </p>
        <div className="flex flex-col gap-1">
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => setCategory(c.value)}
              className={cn(
                'text-left text-sm px-3 py-2 rounded-lg transition-colors',
                category === c.value
                  ? 'bg-brand-900 text-white font-medium'
                  : 'text-brand-600 hover:bg-brand-50',
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Hardness */}
      <div>
        <p className="text-xs font-medium text-brand-700 uppercase tracking-wider mb-3">
          Độ cứng
        </p>
        <div className="flex flex-col gap-1">
          {HARDNESS_OPTS.map((h) => (
            <button
              key={h.value}
              onClick={() => setHardness(h.value)}
              className={cn(
                'text-left text-sm px-3 py-2 rounded-lg transition-colors',
                hardness === h.value
                  ? 'bg-brand-900 text-white font-medium'
                  : 'text-brand-600 hover:bg-brand-50',
              )}
            >
              {h.label}
            </button>
          ))}
        </div>
      </div>

      {/* Reset */}
      {hasFilter && (
        <button
          onClick={resetFilters}
          className="text-xs text-brand-400 hover:text-brand-700 transition-colors
                     flex items-center gap-1"
        >
          <X className="w-3 h-3" /> Xóa bộ lọc
        </button>
      )}
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

      {/* Page header */}
      <div className="mb-6">
        <p className="section-eye">Danh mục sản phẩm</p>
        <h1 className="section-title">Bộ sưu tập Vương Quốc Đệm</h1>
      </div>

      <div className="flex gap-8">

        {/* ── Desktop sidebar ──────────────────────────────────── */}
        <aside className="hidden lg:block w-52 flex-shrink-0">
          <FilterPanel />
        </aside>

        {/* ── Main content ─────────────────────────────────────── */}
        <div className="flex-1 min-w-0">

          {/* Toolbar */}
          <div className="flex items-center justify-between mb-5 gap-3">
            {/* Mobile filter toggle */}
            <button
              onClick={() => setFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 text-sm border border-brand-200
                         px-3 py-2 rounded-lg hover:bg-brand-50 transition-colors text-brand-700"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Bộ lọc
              {hasFilter && (
                <span className="w-4 h-4 bg-brand-900 text-white text-[9px] rounded-full
                                 flex items-center justify-center font-bold">!</span>
              )}
            </button>

            <p className="text-sm text-brand-400">
              {filtered.length} sản phẩm
            </p>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="text-sm border border-brand-200 rounded-lg px-3 py-2
                         bg-white text-brand-700 focus:outline-none focus:border-brand-400
                         cursor-pointer"
            >
              {SORT_OPTS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Active filter chips */}
          {hasFilter && (
            <div className="flex flex-wrap gap-2 mb-4">
              {category !== 'all' && (
                <span className="flex items-center gap-1 text-xs bg-brand-100 text-brand-700
                                 px-3 py-1 rounded-full">
                  {CATEGORIES.find((c) => c.value === category)?.label}
                  <button onClick={() => setCategory('all')} aria-label="Xóa bộ lọc danh mục">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {hardness !== 'all' && (
                <span className="flex items-center gap-1 text-xs bg-brand-100 text-brand-700
                                 px-3 py-1 rounded-full">
                  {HARDNESS_LABELS[hardness]}
                  <button onClick={() => setHardness('all')} aria-label="Xóa bộ lọc độ cứng">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Product grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {[...Array(6)].map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
              <p className="text-brand-300 text-4xl">🛏️</p>
              <p className="text-brand-600 font-medium">Không tìm thấy sản phẩm phù hợp</p>
              <button
                onClick={resetFilters}
                className="text-sm text-brand-500 underline underline-offset-2"
              >
                Xóa bộ lọc
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>

      {/* ── Mobile filter drawer ──────────────────────────────── */}
      {filterOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-[90] lg:hidden"
            onClick={() => setFilterOpen(false)}
            aria-hidden="true"
          />
          <aside className="fixed left-0 top-0 h-full w-72 bg-white z-[100] p-6
                            shadow-2xl overflow-y-auto lg:hidden">
            <div className="flex items-center justify-between mb-6">
              <span className="font-medium text-brand-900">Bộ lọc</span>
              <button
                onClick={() => setFilterOpen(false)}
                className="text-brand-400 hover:text-brand-700"
                aria-label="Đóng bộ lọc"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterPanel />
          </aside>
        </>
      )}
    </div>
  )
}
