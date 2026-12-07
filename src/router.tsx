import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { StorefrontLayout }   from './components/layout/StorefrontLayout'
import { AdminLayout }        from './components/layout/AdminLayout'
import { ProductCardSkeleton } from './components/ui/Skeleton'
import { ProtectedAdminRoute } from './components/layout/ProtectedRoute'

// ── Lazy pages (code splitting per route) ─────────────────────────
const HomePage          = lazy(() => import('./pages/storefront/HomePage').then(m => ({ default: m.HomePage })))
const CatalogPage       = lazy(() => import('./pages/storefront/CatalogPage').then(m => ({ default: m.CatalogPage })))
const ProductDetailPage = lazy(() => import('./pages/storefront/ProductDetailPage').then(m => ({ default: m.ProductDetailPage })))
const CustomOrderPage   = lazy(() => import('./pages/storefront/CustomOrderPage').then(m => ({ default: m.CustomOrderPage })))
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })))
const LoginPage = lazy(() => import('./pages/storefront/LoginPage').then(m => ({ default: m.LoginPage })))

// ── Loading fallback ──────────────────────────────────────────────
function PageLoader() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[...Array(6)].map((_, i) => <ProductCardSkeleton key={i} />)}
      </div>
    </div>
  )
}

// ── Placeholder for unbuilt pages ─────────────────────────────────
function ComingSoon({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] gap-3 text-center px-4">
      <p className="text-4xl">🛏️</p>
      <h2 className="text-lg font-medium text-brand-900">{title}</h2>
      <p className="text-sm text-brand-400">Trang này đang được phát triển.</p>
    </div>
  )
}

// ── Router ────────────────────────────────────────────────────────
const router = createBrowserRouter([
  {
    path: '/',
    element: <StorefrontLayout />,
    children: [
      { index: true,             element: <Suspense fallback={<PageLoader />}><HomePage /></Suspense> },
      { path: 'danh-muc',        element: <Suspense fallback={<PageLoader />}><CatalogPage /></Suspense> },
      { path: 'san-pham/:slug',  element: <Suspense fallback={<PageLoader />}><ProductDetailPage /></Suspense> },
      { path: 'ca-nhan-hoa',     element: <Suspense fallback={<PageLoader />}><CustomOrderPage /></Suspense> },
      { path: 'dang-nhap',       element: <Suspense fallback={<PageLoader />}><LoginPage /></Suspense> },
      { path: 'thanh-toan',      element: <ComingSoon title="Thanh toán" /> },
      { path: 'tai-khoan',       element: <ComingSoon title="Tài khoản" /> },
      { path: 'xuong-san-xuat',  element: <ComingSoon title="Xưởng sản xuất Hưng Yên" /> },
      { path: 'gioi-thieu',      element: <ComingSoon title="Giới thiệu" /> },
      { path: 'lien-he',         element: <ComingSoon title="Liên hệ" /> },
      { path: 'blog',            element: <ComingSoon title="Blog giấc ngủ" /> },
    ],
  },
  {
    path: '/admin',
    element: <ProtectedAdminRoute />, // Lớp bảo vệ: Kiểm tra thẻ nhân viên trước
    children: [
      {
        element: <AdminLayout />,     // Nếu qua cửa, hiển thị Khung giao diện (Sidebar)
        children: [
          // Bên trong mới là các trang nội dung
          { index: true, element: <Suspense fallback={<PageLoader />}><AdminDashboardPage /></Suspense> },
          { path: 'don-hang', element: <ComingSoon title="Quản lý đơn hàng" /> },
          { path: 'san-pham', element: <ComingSoon title="Quản lý sản phẩm" /> },
          { path: 'khach-hang', element: <ComingSoon title="Quản lý khách hàng" /> },
          { path: 'ai-chat', element: <ComingSoon title="AI Chat Log" /> },
          { path: 'san-xuat', element: <ComingSoon title="Quản lý sản xuất" /> },
          { path: 'giao-hang', element: <ComingSoon title="Giao hàng" /> },
          { path: 'nguyen-lieu', element: <ComingSoon title="Nguyên liệu xưởng" /> },
          { path: 'bao-cao', element: <ComingSoon title="Báo cáo AI" /> },
        ],
      },
    ],
  },
  {
    path: '*',
    element: (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-6xl font-light text-brand-200">404</p>
        <p className="text-brand-500">Trang không tìm thấy</p>
        <a href="/" className="text-sm text-brand-600 underline underline-offset-2">
          Về trang chủ
        </a>
      </div>
    ),
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
