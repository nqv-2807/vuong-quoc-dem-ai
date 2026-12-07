import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBag, Search, Heart, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useStore } from '../../store/useStore'

const NAV_LINKS = [
  { label: 'Bộ sưu tập', to: '/danh-muc' },
  { label: 'Cá nhân hóa', to: '/ca-nhan-hoa' },
  { label: 'Xưởng sản xuất', to: '/xuong-san-xuat' },
  { label: 'Liên hệ', to: '/lien-he' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { itemCount, setCartOpen, setSearchOpen } = useStore()
  const count = itemCount()
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-50 bg-brand-900 border-b border-brand-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center h-14 gap-6">

          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <span className="text-[13px] font-medium tracking-[0.1em] text-brand-100">
              VƯƠNG QUỐC ĐỆM{' '}
              <span className="text-brand-400">LUXURY</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 flex-1">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-xs text-brand-300 hover:text-brand-100 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3 ml-auto">
            <button
              onClick={() => setSearchOpen(true)}
              className="text-brand-400 hover:text-brand-200 transition-colors"
              aria-label="Tìm kiếm"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              className="text-brand-400 hover:text-brand-200 transition-colors"
              aria-label="Yêu thích"
            >
              <Heart className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigate('/dang-nhap')}
              className="hidden sm:block text-xs text-brand-300 border border-brand-700
                         px-3 py-1.5 rounded-md hover:bg-brand-800 transition-colors"
            >
              Đăng nhập
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-1.5 bg-brand-400 text-white
                         text-xs px-3 py-1.5 rounded-md hover:bg-brand-500 transition-colors"
              aria-label={`Giỏ hàng (${count} sản phẩm)`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Giỏ hàng</span>
              {count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-white text-brand-900
                                 text-[9px] font-bold rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>

            {/* Mobile toggle */}
            <button
              className="md:hidden text-brand-400 hover:text-brand-200"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <nav className="md:hidden border-t border-brand-800 py-3 flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setMobileOpen(false)}
                className="text-sm text-brand-300 hover:text-brand-100 px-1 py-2 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
