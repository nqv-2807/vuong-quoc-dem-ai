import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Package, ShoppingBag, Users,
  MessageSquare, Wrench, Truck, Box, LogOut,
} from 'lucide-react'
import { cn } from '../../lib/utils'  
import { signOut } from 'firebase/auth'
import { auth } from '../../lib/firebase'
import { useStore } from '../../store/useStore'

const NAV = [
  { section: 'Tổng quan', items: [
    { label:'Dashboard',  icon:LayoutDashboard, to:'/admin' },
    { label:'Báo cáo AI', icon:MessageSquare,   to:'/admin/bao-cao' },
  ]},
  { section: 'Quản lý', items: [
    { label:'Đơn hàng',  icon:ShoppingBag, to:'/admin/don-hang', badge:'8' },
    { label:'Sản phẩm',  icon:Package,     to:'/admin/san-pham' },
    { label:'Khách hàng',icon:Users,       to:'/admin/khach-hang' },
    { label:'AI Chat Log',icon:MessageSquare, to:'/admin/ai-chat' },
  ]},
  { section: 'Xưởng', items: [
    { label:'Sản xuất',   icon:Wrench, to:'/admin/san-xuat' },
    { label:'Giao hàng',  icon:Truck,  to:'/admin/giao-hang' },
    { label:'Nguyên liệu',icon:Box,    to:'/admin/nguyen-lieu', badge:'!' },
  ]},
]

export function AdminLayout() {
  const navigate = useNavigate()
  const { setUser, addToast } = useStore() // Lấy hàm xóa user và hiện thông báo từ Store

  const handleLogout = async () => {
    try {
      await signOut(auth) // 1. Đăng xuất khỏi Firebase Auth
      setUser(null)       // 2. Xóa trạng thái user trong Zustand về null
      addToast({ type: 'info', message: 'Đã đăng xuất tài khoản quản trị' })
      navigate('/dang-nhap') // 3. Đẩy về trang đăng nhập
    } catch (error: any) {
      console.error('Lỗi đăng xuất:', error)
    }
  }

  return (
    <div className="flex h-screen bg-brand-50 overflow-hidden">

      {/* Sidebar */}
      <aside className="w-52 bg-brand-900 flex flex-col flex-shrink-0 overflow-y-auto">

        {/* Logo */}
        <div className="px-4 pt-4 pb-3 border-b border-brand-800">
          <p className="text-[11px] font-medium tracking-widest text-brand-100">VQĐ ADMIN</p>
          <p className="text-[10px] text-brand-500 mt-0.5">Xưởng Hưng Yên</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-3">
          {NAV.map((group) => (
            <div key={group.section} className="mb-2">
              <p className="text-[9px] font-medium text-brand-600 uppercase tracking-widest
                            px-4 py-2">
                {group.section}
              </p>
              {group.items.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/admin'}
                    className={({ isActive }) => cn(
                      'flex items-center gap-2.5 px-4 py-2 mx-2 rounded-lg',
                      'text-xs transition-colors',
                      isActive
                        ? 'bg-brand-800 text-brand-100'
                        : 'text-brand-500 hover:bg-brand-800 hover:text-brand-300',
                    )}
                  >
                    <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className={cn(
                        'text-[9px] px-1.5 py-0.5 rounded font-bold',
                        item.badge === '!'
                          ? 'bg-amber-500 text-white'
                          : 'bg-brand-700 text-brand-300',
                      )}>
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                )
              })}
            </div>
          ))}
        </nav>

        {/* User */}
        <div className="px-4 py-3 border-t border-brand-800">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-7 h-7 rounded-full bg-brand-400 flex items-center justify-center
                            text-[10px] font-bold text-white flex-shrink-0">
              AD
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-brand-200 truncate">Admin chính</p>
              <p className="text-[9px] text-brand-500">Quyền cao nhất</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-[11px] text-brand-500
                       hover:text-brand-300 transition-colors w-full"
          >
            <LogOut className="w-3 h-3" />
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
