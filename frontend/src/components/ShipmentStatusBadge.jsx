import React from 'react'
import {
  CheckCircle2,
  Clock,
  Truck,
  AlertTriangle,
  Package,
  XCircle,
  Radio
} from 'lucide-react'

export default function ShipmentStatusBadge({ status }) {
  const normalized = (status || 'ORDER_RECEIVED').toUpperCase()

  const config = {
    ORDER_RECEIVED: {
      label: 'Order Received',
      bg: 'bg-sky-50 text-sky-700 border-sky-200',
      dot: 'bg-sky-500',
      icon: Package
    },
    PICKED_UP: {
      label: 'Picked Up',
      bg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      dot: 'bg-indigo-500',
      icon: Clock
    },
    IN_TRANSIT: {
      label: 'In Transit',
      bg: 'bg-blue-50 text-blue-700 border-blue-200',
      dot: 'bg-blue-500 animate-pulse',
      icon: Truck
    },
    OUT_FOR_DELIVERY: {
      label: 'Out For Delivery',
      bg: 'bg-amber-50 text-amber-700 border-amber-200',
      dot: 'bg-amber-500 animate-ping',
      icon: Radio
    },
    DELIVERED: {
      label: 'Delivered',
      bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      dot: 'bg-emerald-500',
      icon: CheckCircle2
    },
    DELAYED: {
      label: 'Delayed',
      bg: 'bg-rose-50 text-rose-700 border-rose-200',
      dot: 'bg-rose-500',
      icon: AlertTriangle
    },
    CANCELLED: {
      label: 'Cancelled',
      bg: 'bg-slate-100 text-slate-600 border-slate-300',
      dot: 'bg-slate-400',
      icon: XCircle
    }
  }

  const { label, bg, dot, icon: Icon } = config[normalized] || config.ORDER_RECEIVED

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${bg}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      <Icon className="w-3.5 h-3.5" />
      <span>{label}</span>
    </span>
  )
}
