import { Link } from 'react-router-dom'
import { Star, ShoppingBag } from 'lucide-react'
import { cn, formatPrice, discountPercent } from '../../lib/utils'
import { useStore } from '../../store/useStore'
import type { Product } from '../../types'

interface ProductCardProps {
  product: Product
  className?: string
}

const BADGE_STYLES = {
  'ban-chay': 'bg-brand-900 text-brand-100',
  moi:        'bg-brand-400 text-white',
  sale:       'bg-red-500   text-white',
}
const BADGE_LABELS = {
  'ban-chay': 'Bán chạy',
  moi:        'Mới',
  sale:       'Sale',
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addItem, addToast } = useStore()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      productId: product.id,
      name:      product.name,
      price:     product.price,
      quantity:  1,
      size:      product.sizes[0] ?? '180x200',
      image:     product.images[0],
    })
    addToast({ type: 'success', message: `Đã thêm "${product.name}" vào giỏ hàng` })
  }

  const discount = product.originalPrice
    ? discountPercent(product.originalPrice, product.price)
    : 0

  return (
    <Link
      to={`/san-pham/${product.slug}`}
      className={cn(
        'card group block overflow-hidden hover:shadow-card transition-shadow duration-200',
        className,
      )}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-brand-100 aspect-[4/3]">
        {product.images[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-brand-300 text-xs">
            [Ảnh sản phẩm]
          </div>
        )}

        {product.badge && (
          <span className={cn('absolute top-2 left-2 badge', BADGE_STYLES[product.badge])}>
            {BADGE_LABELS[product.badge]}
          </span>
        )}

        {discount > 0 && (
          <span className="absolute top-2 right-2 badge bg-red-50 text-red-600">
            -{discount}%
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-[10px] text-brand-400 uppercase tracking-wider mb-1">
          {product.material}
        </p>
        <h3 className="text-sm font-medium text-brand-900 leading-snug mb-1.5 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-xs text-brand-500 line-clamp-2 mb-3">
          {product.description}
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-base font-medium text-brand-800">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-brand-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-brand-100">
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-brand-400 text-brand-400" />
            <span className="text-xs text-brand-500">
              {product.rating} ({product.reviewCount})
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 text-xs bg-brand-900 text-white
                       px-3 py-1.5 rounded-md hover:bg-brand-700 transition-colors"
            aria-label={`Thêm ${product.name} vào giỏ hàng`}
          >
            <ShoppingBag className="w-3 h-3" />
            Thêm vào giỏ
          </button>
        </div>
      </div>
    </Link>
  )
}
