import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Shield, Truck, RefreshCw, Award } from 'lucide-react'

const LINKS = {
  'Sản phẩm': [
    { label: 'Nệm cao cấp', to: '/danh-muc?category=nem' },
    { label: 'Topper', to: '/danh-muc?category=toper' },
    { label: 'Chăn ga gối', to: '/danh-muc?category=chan-ga' },
    { label: 'Đặt kích thước riêng', to: '/ca-nhan-hoa' },
  ],
  'Về chúng tôi': [
    { label: 'Xưởng sản xuất', to: '/xuong-san-xuat' },
    { label: 'Câu chuyện thương hiệu', to: '/gioi-thieu' },
    { label: 'Blog giấc ngủ', to: '/blog' },
  ],
  'Hỗ trợ': [
    { label: 'Liên hệ', to: '/lien-he' },
    { label: 'Chính sách bảo hành', to: '/bao-hanh' },
    { label: 'Chính sách đổi trả', to: '/doi-tra' },
    { label: 'Câu hỏi thường gặp', to: '/faq' },
  ],
}

const PERKS = [
  { icon: Shield,    label: 'Bảo hành 10 năm' },
  { icon: RefreshCw, label: 'Đổi trả 100 ngày' },
  { icon: Truck,     label: 'Giao hàng miễn phí' },
  { icon: Award,     label: '100% Made in Vietnam' },
]

export function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-300">

      {/* Perks bar */}
      <div className="border-b border-brand-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {PERKS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <Icon className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <span className="text-xs">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Brand */}
          <div>
            <div className="text-sm font-medium tracking-widest text-brand-100 mb-4">
              VƯƠNG QUỐC ĐỆM <span className="text-brand-400">LUXURY</span>
            </div>
            <p className="text-xs leading-relaxed mb-4">
              Sản xuất trực tiếp tại xưởng Hưng Yên — không qua trung gian.
              Chất lượng Luxury Minimalist, giá D2C thực sự.
            </p>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-brand-400" />
                <span>Khu công nghiệp Phố Nối, Hưng Yên</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 flex-shrink-0 text-brand-400" />
                <span>1800 xxxx (miễn phí)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 flex-shrink-0 text-brand-400" />
                <span>hello@vuongquocdem.vn</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title}>
              <div className="text-xs font-medium text-brand-100 mb-4 tracking-wider uppercase">
                {title}
              </div>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="text-xs hover:text-brand-100 transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row
                        items-center justify-between gap-2">
          <span className="text-[11px]">
            © 2025 Vương Quốc Đệm Luxury. Xưởng sản xuất tại Hưng Yên, Việt Nam.
          </span>
          <div className="flex gap-4 text-[11px]">
            <Link to="/chinh-sach-bao-mat" className="hover:text-brand-100 transition-colors">
              Chính sách bảo mật
            </Link>
            <Link to="/dieu-khoan" className="hover:text-brand-100 transition-colors">
              Điều khoản sử dụng
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
