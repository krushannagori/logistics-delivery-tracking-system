import { useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import StatCard from '../components/StatCard'
import ShipmentStatusBadge from '../components/ShipmentStatusBadge'
import { getAllShipments } from '../services/shipmentService'
import { Package, Truck, CheckCircle2, AlertTriangle } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

export default function Dashboard() {
  const [shipments, setShipments] = useState([])

  useEffect(() => {
    getAllShipments().then(setShipments).catch(() => setShipments([]))
  }, [])

  const total = shipments.length
  const delivered = shipments.filter(s => s.status === 'DELIVERED').length
  const inTransit = shipments.filter(s => s.status === 'IN_TRANSIT').length
  const delayed = shipments.filter(s => s.status === 'DELAYED').length

  const chartData = ['ORDER_RECEIVED', 'PICKED_UP', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED', 'DELAYED']
    .map(status => ({
      status: status.replaceAll('_', ' '),
      count: shipments.filter(s => s.status === status).length
    }))

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-1">Good Morning 👋</h1>
        <p className="text-slate-500 mb-6">Here's what's happening with your shipments today.</p>

        <div className="grid grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Shipments" value={total} icon={Package} />
          <StatCard label="In Transit" value={inTransit} icon={Truck} />
          <StatCard label="Delivered" value={delivered} icon={CheckCircle2} sub={total ? `${Math.round((delivered/total)*100)}% on-time` : undefined} />
          <StatCard label="Delayed" value={delayed} icon={AlertTriangle} />
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h2 className="font-semibold text-slate-700 mb-4">Shipments by Status</h2>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="status" tick={{ fontSize: 11 }} interval={0} angle={-15} textAnchor="end" height={60} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h2 className="font-semibold text-slate-700 mb-4">Recent Shipments</h2>
            <div className="space-y-3 max-h-72 overflow-y-auto">
              {shipments.slice(0, 6).map(s => (
                <div key={s.id} className="flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-slate-700">{s.trackingNumber}</p>
                    <p className="text-xs text-slate-400">{s.receiverName}</p>
                  </div>
                  <ShipmentStatusBadge status={s.status} />
                </div>
              ))}
              {shipments.length === 0 && <p className="text-sm text-slate-400">No shipments yet.</p>}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
