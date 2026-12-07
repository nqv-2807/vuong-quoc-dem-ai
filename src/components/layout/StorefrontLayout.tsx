import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { CartDrawer } from '../storefront/CartDrawer'
import { ChatWidget } from '../ai/ChatWidget'
import { ToastContainer } from '../ui/Toast'

export function StorefrontLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />

      {/* Floating overlays */}
      <CartDrawer />
      <ChatWidget />
      <ToastContainer />
    </div>
  )
}
