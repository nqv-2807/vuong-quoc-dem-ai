import { X, Trash2, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../../store/useStore'
import { formatPrice } from '../../lib/utils'

export function CartDrawer() {
  const { cartOpen, setCartOpen, items, removeItem, updateQty, total } = useStore()

  if (!cartOpen) return null

  const totalPrice = total()

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-[90] transition-opacity"
        onClick={() => setCartOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-[100]
                   shadow-2xl flex flex-col"
        aria-label="Giỏ hàng"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-brand-100">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-brand-600" />
            <span className="font-medium text-sm text-brand-900">
              Giỏ hàng ({items.length})
            </span>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            className="text-brand-400 hover:text-brand-700 transition-colors"
            aria-label="Đóng giỏ hàng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 gap-3 text-center">
              <ShoppingBag className="w-10 h-10 text-brand-200" />
              <p className="text-sm text-brand-400">Giỏ hàng của bạn đang trống</p>
              <Link
                to="/danh-muc"
                onClick={() => setCartOpen(false)}
                className="text-xs text-brand-600 underline underline-offset-2"
              >
                Khám phá sản phẩm
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.productId}-${item.size}`}
                   className="flex gap-3 pb-4 border-b border-brand-100 last:border-0">
                {/* Image */}
                <div className="w-16 h-16 bg-brand-100 rounded-lg flex-shrink-0 overflow-hidden">
                  {item.image ? (
                    <img src={item.image} alt={item.name}
                         className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center
                                    text-brand-300 text-[9px]">IMG</div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-brand-900 line-clamp-2 leading-snug">
                    {item.name}
                  </p>
                  <p className="text-xs text-brand-400 mt-0.5">{item.size}</p>
                  <div className="flex items-center justify-between mt-2">
                    {/* Qty */}
                    <div className="flex items-center gap-1.5 border border-brand-200 rounded-md">
                      <button
                        onClick={() => updateQty(item.productId, item.size, item.quantity - 1)}
                        className="w-6 h-6 flex items-center justify-center text-brand-600
                                   hover:bg-brand-50 rounded-l-md transition-colors text-sm"
                        aria-label="Giảm số lượng"
                      >−</button>
                      <span className="text-xs font-medium w-5 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.productId, item.size, item.quantity + 1)}
                        className="w-6 h-6 flex items-center justify-center text-brand-600
                                   hover:bg-brand-50 rounded-r-md transition-colors text-sm"
                        aria-label="Tăng số lượng"
                      >+</button>
                    </div>

                    {/* Price + delete */}
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-brand-800">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                      <button
                        onClick={() => removeItem(item.productId, item.size)}
                        className="text-brand-300 hover:text-red-500 transition-colors"
                        aria-label="Xóa sản phẩm"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-brand-100 px-5 py-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-brand-500">Tạm tính</span>
              <span className="font-medium text-brand-900">{formatPrice(totalPrice)}</span>
            </div>
            <p className="text-[11px] text-brand-400">
              Miễn phí vận chuyển · Giao 3–5 ngày làm việc
            </p>
            <Link
              to="/thanh-toan"
              onClick={() => setCartOpen(false)}
              className="block w-full text-center bg-brand-900 text-white text-sm
                         py-3 rounded-lg hover:bg-brand-700 transition-colors font-medium"
            >
              Tiến hành thanh toán
            </Link>
            <button
              onClick={() => setCartOpen(false)}
              className="block w-full text-center text-xs text-brand-400
                         hover:text-brand-700 transition-colors"
            >
              Tiếp tục mua sắm
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
