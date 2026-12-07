import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn, formatPrice } from '../../lib/utils'

interface KPI {
  label: string
  value: string | number
  delta?: number      // % so với kỳ trước
  prefix?: string
  isCurrency?: boolean
}

interface KPIGridProps {
  kpis: KPI[]
}

export function KPIGrid({ kpis }: KPIGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {kpis.map((k) => {
        const isUp = (k.delta ?? 0) >= 0
        return (
          <div key={k.label} className="card p-4">
            <p className="text-[10px] text-brand-400 uppercase tracking-wider mb-2">
              {k.label}
            </p>
            <p className="text-2xl font-medium text-brand-900 tabular-nums">
              {k.isCurrency && typeof k.value === 'number'
                ? formatPrice(k.value)
                : `${k.prefix ?? ''}${k.value}`}
            </p>
            {k.delta !== undefined && (
              <div className={cn(
                'flex items-center gap-1 mt-1.5 text-xs',
                isUp ? 'text-green-600' : 'text-red-500',
              )}>
                {isUp
                  ? <TrendingUp className="w-3 h-3" />
                  : <TrendingDown className="w-3 h-3" />
                }
                <span>{isUp ? '+' : ''}{k.delta}% so kỳ trước</span>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

// ── Default KPIs for dashboard ────────────────────────────────────
export const SAMPLE_KPIS: KPI[] = [
  { label: 'Doanh thu hôm nay', value: 48_200_000, delta: 18,  isCurrency: true },
  { label: 'Đơn hàng mới',      value: 12,          delta: 33               },
  { label: 'Đang sản xuất',     value: 7,           delta: undefined         },
  { label: 'Tỉ lệ chuyển đổi', value: '4.8%',      delta: 0.6               },
]
