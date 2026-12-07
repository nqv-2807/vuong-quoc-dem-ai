import { useState } from 'react'
import { cn, formatPrice, ORDER_STATUS_COLORS, ORDER_STATUS_LABELS } from '../../lib/utils'
import type { Order, OrderStatus } from '../../types'

const COLUMNS: { status: OrderStatus; label: string }[] = [
  { status: 'cho-xuong',  label: 'Chờ xưởng'   },
  { status: 'dang-may',   label: 'Đang may'     },
  { status: 'dang-giao',  label: 'Đang giao'    },
  { status: 'hoan-thanh', label: 'Hoàn thành'   },
]

interface KanbanBoardProps {
  orders: Order[]
  onStatusChange?: (orderId: string, newStatus: OrderStatus) => void
}

export function KanbanBoard({ orders, onStatusChange }: KanbanBoardProps) {
  const [dragging, setDragging] = useState<string | null>(null)

  const byStatus = (status: OrderStatus) =>
    orders.filter((o) => o.status === status)

  const onDragStart = (orderId: string) => setDragging(orderId)
  const onDragEnd   = () => setDragging(null)

  const onDrop = (status: OrderStatus) => {
    if (dragging && onStatusChange) {
      onStatusChange(dragging, status)
    }
    setDragging(null)
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {COLUMNS.map(({ status, label }) => {
        const colOrders = byStatus(status)
        return (
          <div
            key={status}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => onDrop(status)}
            className="bg-brand-50 rounded-xl p-3 min-h-[200px]"
          >
            {/* Column header */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-brand-700">{label}</span>
              <span className="text-xs bg-white border border-brand-200 text-brand-500
                               w-5 h-5 rounded-full flex items-center justify-center">
                {colOrders.length}
              </span>
            </div>

            {/* Cards */}
            <div className="space-y-2">
              {colOrders.map((order) => (
                <div
                  key={order.id}
                  draggable
                  onDragStart={() => onDragStart(order.id)}
                  onDragEnd={onDragEnd}
                  className={cn(
                    'bg-white border border-brand-200 rounded-lg p-3 cursor-grab',
                    'hover:border-brand-400 transition-colors select-none',
                    'active:cursor-grabbing',
                    dragging === order.id && 'opacity-40',
                  )}
                >
                  <div className="flex items-start justify-between gap-1 mb-2">
                    <span className="text-xs font-medium text-brand-900">
                      #{order.id.slice(-4).toUpperCase()}
                    </span>
                    <span className={cn('badge text-[9px]', ORDER_STATUS_COLORS[order.status])}>
                      {ORDER_STATUS_LABELS[order.status]}
                    </span>
                  </div>

                  <p className="text-[11px] text-brand-600 line-clamp-2 mb-2 leading-snug">
                    {order.items.map((i) => i.name).join(', ')}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-brand-800">
                      {formatPrice(order.total)}
                    </span>
                    <span className="text-[10px] text-brand-400">
                      {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                </div>
              ))}

              {colOrders.length === 0 && (
                <div className="text-[11px] text-brand-300 text-center py-6">
                  Không có đơn
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
