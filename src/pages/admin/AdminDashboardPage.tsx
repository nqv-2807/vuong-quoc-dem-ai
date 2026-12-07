import { Link } from 'react-router-dom'
import { Download, Sparkles, AlertTriangle, TrendingUp } from 'lucide-react'
import { KPIGrid, SAMPLE_KPIS } from '../../components/admin/KPIGrid'
import { KanbanBoard } from '../../components/admin/KanbanBoard'
import { formatPrice, ORDER_STATUS_COLORS, ORDER_STATUS_LABELS } from '../../lib/utils'
import type { Order } from '../../types'

// ── Mock orders (thay bằng Firestore onSnapshot) ──────────────────
const MOCK_ORDERS: Order[] = [
  { id:'ord-0892', userId:'u1', total:12_500_000, status:'cho-xuong',
    createdAt: new Date('2025-05-09'),
    address: 'Hà Nội',
    items:[{ productId:'1', name:'Nệm Latex 180x200 — Vừa phải', price:12_500_000, quantity:1, size:'180x200' }] },
  { id:'ord-0891', userId:'u2', total:2_890_000,  status:'dang-may',
    createdAt: new Date('2025-05-09'),
    address: 'TP.HCM',
    items:[{ productId:'6', name:'Bộ chăn ga Tencel — King size', price:2_890_000, quantity:1, size:'200x200' }] },
  { id:'ord-0890', userId:'u3', total:3_200_000,  status:'dang-giao',
    createdAt: new Date('2025-05-08'),
    address: 'Đà Nẵng',
    items:[{ productId:'4', name:'Topper Memory Foam 160x200', price:3_200_000, quantity:1, size:'160x200' }] },
  { id:'ord-0889', userId:'u4', total:13_700_000, status:'hoan-thanh',
    createdAt: new Date('2025-05-07'),
    address: 'Hải Phòng',
    items:[{ productId:'c1', name:'Custom Nệm 170x210 Latex Cứng', price:13_700_000, quantity:1, size:'170x210' }] },
  { id:'ord-0888', userId:'u5', total:8_900_000,  status:'cho-xuong',
    createdAt: new Date('2025-05-09'),
    address: 'Cần Thơ',
    items:[{ productId:'2', name:'Nệm Foam Ortho 180x200', price:8_900_000, quantity:1, size:'180x200' }] },
]

const AI_INSIGHTS = [
  { type: 'hot'  as const, icon: TrendingUp,    color: 'text-brand-600',
    bg: 'bg-brand-50', border: 'border-brand-200',
    label: 'Xu hướng sắp tới',
    text: 'Nệm lò xo túi dự kiến tăng 40% vào tháng 8–9 theo mùa khai giảng. Cân nhắc nhập thêm nguyên liệu.' },
  { type: 'warn' as const, icon: AlertTriangle,  color: 'text-amber-600',
    bg: 'bg-amber-50',  border: 'border-amber-200',
    label: 'Cảnh báo nguyên liệu',
    text: 'Latex tự nhiên còn ~120m². Với tốc độ đơn hiện tại, cần nhập thêm trong 5 ngày tới.' },
  { type: 'hot'  as const, icon: Sparkles,       color: 'text-purple-600',
    bg: 'bg-purple-50', border: 'border-purple-200',
    label: 'AI tóm tắt tuần này',
    text: '86% đánh giá 5 sao. Khách khen thoáng khí và giao hàng nhanh. 3 review đề nghị thêm màu cho chăn ga.' },
]

const REVENUE_BARS = [
  { label:'T3', h:48 }, { label:'T4', h:62 }, { label:'T5', h:38 },
  { label:'T6', h:75 }, { label:'T7', h:55 }, { label:'CN', h:44 },
  { label:'Hôm nay', h:90, hi: true },
]

export function AdminDashboardPage() {
  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium text-brand-900">Tổng quan hôm nay</h1>
          <p className="text-xs text-brand-400 mt-0.5">
            {new Date().toLocaleDateString('vi-VN', {
              weekday:'long', year:'numeric', month:'long', day:'numeric',
            })}
          </p>
        </div>
        <button className="flex items-center gap-2 text-xs border border-brand-200
                           px-3 py-2 rounded-lg hover:bg-brand-50 transition-colors text-brand-700">
          <Download className="w-3.5 h-3.5" />
          Xuất báo cáo
        </button>
      </div>

      {/* KPIs */}
      <KPIGrid kpis={SAMPLE_KPIS} />

      {/* Revenue chart + AI insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Revenue chart */}
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <p className="text-sm font-medium text-brand-900">Doanh thu 7 ngày qua</p>
            <span className="text-[10px] bg-brand-100 text-brand-500 px-2 py-1 rounded">
              Theo ngày
            </span>
          </div>
          <div className="flex items-end gap-2 h-32">
            {REVENUE_BARS.map((b) => (
              <div key={b.label} className="flex-1 flex flex-col items-center gap-1.5">
                <div
                  className={`w-full rounded-t-md transition-all ${
                    b.hi ? 'bg-brand-700' : 'bg-brand-200'
                  }`}
                  style={{ height: `${b.h}%` }}
                />
                <span className="text-[9px] text-brand-400">{b.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI insights */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <p className="text-sm font-medium text-brand-900">AI dự báo & cảnh báo</p>
          </div>
          <div className="space-y-3">
            {AI_INSIGHTS.map((ins) => {
              const Icon = ins.icon
              return (
                <div key={ins.label}
                     className={`rounded-xl border p-3 ${ins.bg} ${ins.border}`}>
                  <div className="flex items-center gap-1.5 mb-1">
                    <Icon className={`w-3.5 h-3.5 ${ins.color}`} />
                    <span className={`text-[10px] font-medium uppercase tracking-wide ${ins.color}`}>
                      {ins.label}
                    </span>
                  </div>
                  <p className="text-xs text-brand-700 leading-relaxed">{ins.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Kanban */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm font-medium text-brand-900">Theo dõi đơn hàng — Real-time</p>
          <Link to="/admin/don-hang"
                className="text-xs text-brand-400 hover:text-brand-700 transition-colors">
            Xem tất cả →
          </Link>
        </div>
        <KanbanBoard
          orders={MOCK_ORDERS}
          onStatusChange={(id, status) => console.log('update', id, status)}
        />
      </div>

      {/* Recent orders table */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-medium text-brand-900">Đơn hàng mới nhất</p>
          <Link to="/admin/don-hang"
                className="text-xs text-brand-400 hover:text-brand-700 transition-colors">
            Xem tất cả →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-brand-100">
                {['Mã đơn', 'Sản phẩm', 'Giá trị', 'Ngày', 'Trạng thái'].map((h) => (
                  <th key={h} className="text-left text-brand-400 font-medium pb-2 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MOCK_ORDERS.map((o) => (
                <tr key={o.id} className="border-b border-brand-50 hover:bg-brand-50
                                          transition-colors">
                  <td className="py-3 pr-4 font-medium text-brand-700">
                    #{o.id.slice(-4).toUpperCase()}
                  </td>
                  <td className="py-3 pr-4 text-brand-600 max-w-[200px] truncate">
                    {o.items[0]?.name}
                  </td>
                  <td className="py-3 pr-4 font-medium text-brand-800">
                    {formatPrice(o.total)}
                  </td>
                  <td className="py-3 pr-4 text-brand-400">
                    {o.createdAt.toLocaleDateString('vi-VN')}
                  </td>
                  <td className="py-3">
                    <span className={`badge ${ORDER_STATUS_COLORS[o.status]}`}>
                      {ORDER_STATUS_LABELS[o.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
