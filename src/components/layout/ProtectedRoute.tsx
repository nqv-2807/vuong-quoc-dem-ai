    import { Navigate, Outlet } from 'react-router-dom'
import { useStore } from '../../store/useStore'

export function ProtectedAdminRoute() {
  const { user } = useStore()

  // 1. Khách chưa đăng nhập -> Đuổi ra trang đăng nhập
  if (!user) {
    return <Navigate to="/dang-nhap" replace />
  }

  // 2. Đăng nhập rồi nhưng không phải Admin -> Đuổi về trang chủ
  if (user.tier !== 'admin') {
    return <Navigate to="/" replace />
  }

  // 3. Đúng là Admin -> Mở cổng cho đi tiếp (Render các trang bên trong)
  return <Outlet />
}