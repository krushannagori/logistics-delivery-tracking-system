import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import StatCard from '../components/StatCard'
import ShipmentStatusBadge from '../components/ShipmentStatusBadge'
import CreateShipmentModal from '../components/CreateShipmentModal'
import { mockAnalytics, mockShipments } from '../data/mockData'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts'
import {
  Package,
  CheckCircle2,
  DollarSign,
  AlertTriangle,
  Search,
  Plus,
  Truck,
  Anchor,
  Plane,
  Train,
  ArrowUpRight,
  ShieldAlert,
  Clock,
  MapPin,
  TrendingUp,
  Radio
} from 'lucide-react'

export default function ShipmentAnalytics() {
  const [shipments, setShipments] = useState(mockShipments)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeAlertTab, setActiveAlertTab] = useState('all')

  const handleCreate = (newShipment) => {
    setShipments([newShipment, ...shipments])
  }

  return (
    <div className="flex bg-slate-50 min-h-screen font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onOpenNewShipment={() => setIsModalOpen(true)} />

        <main className="p-8 space-y-8 flex-1">
          {/* Header Banner (PDF Page 4: "SHIPNOW" & "Good Morning, Krishna Nagori") */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-1 rounded-md bg-rose-500 text-white font-black text-xs tracking-wider uppercase">
                  SHIPNOW
                </span>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">Good Morning, Krishna Nagori</h1>
              </div>
              <p className="text-xs text-slate-500">
                Enterprise Logistics Overview • Real-time operational metrics, profit insights, freight breakdown, and active alerts.
              </p>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow transition"
            >
              <Plus className="w-4 h-4" />
              <span>+ Add New Shipping</span>
            </button>
          </div>

          {/* Top 3 Metric Cards (PDF Page 4) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              title="Active Shipments"
              value="1,284"
              change="+12.4% vs last month"
              isPositive={true}
              icon={Package}
              iconBg="bg-rose-50 text-rose-600"
              subText="Active in network"
            />
            <StatCard
              title="Delivery Performance"
              value="94.3%"
              change="+3.1% SLA compliance"
              isPositive={true}
              icon={CheckCircle2}
              iconBg="bg-emerald-50 text-emerald-600"
              subText="On-time delivery rate"
            />
            <StatCard
              title="Revenue Insights"
              value="$82,450"
              change="+8.7% Month-over-Month"
              isPositive={true}
              icon={DollarSign}
              iconBg="bg-sky-50 text-sky-600"
              subText="Gross freight billing"
            />
          </div>

          {/* Middle Row: Shipment Statistic Trends + Profit Summary + Shipment Type Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Shipment Trends & Comparison (5 Cols) */}
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Shipment Statistic</h3>
                  <p className="text-xs text-slate-400">Comparison with prior fiscal year</p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-black text-slate-900">4,352</span>
                  <span className="text-[10px] text-emerald-600 font-bold block">+18.2% Trend</span>
                </div>
              </div>

              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={mockAnalytics.shipmentStatistics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="thisYear" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} name="This Year" />
                    <Line type="monotone" dataKey="lastYear" stroke="#94a3b8" strokeWidth={2} strokeDasharray="3 3" name="Last Year" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Profit Summary Bar Chart (4 Cols) */}
            <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Profit Summary</h3>
                  <p className="text-xs text-slate-400">Quarterly freight margins</p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-black text-emerald-600">$624,550</span>
                  <span className="text-[10px] text-slate-400 font-medium block">Total YTD</span>
                </div>
              </div>

              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockAnalytics.shipmentStatistics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(val) => `$${val.toLocaleString()}`} />
                    <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Shipment Type Donut Chart (PDF Page 4: Total Shipments 2,500, 3 Cols) */}
            <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">Shipment Type</h3>
                <p className="text-xs text-slate-400 mb-4">Modal share breakdown</p>

                <div className="relative h-44 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={mockAnalytics.freightBreakdown}
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {mockAnalytics.freightBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-xl font-black text-slate-900">2,500</span>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Total</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] pt-3 border-t border-slate-100">
                {mockAnalytics.freightBreakdown.map(f => (
                  <div key={f.name} className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: f.color }} />
                    <span className="text-slate-600 truncate">{f.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Grid: Product Categories + Shipping Route Widget + Shipment Alerts + Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Product Categories (3 Cols) */}
            <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Product Categories</h3>
                  <p className="text-xs text-slate-400">Total 1,000 SKU orders</p>
                </div>
                <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">1,000</span>
              </div>

              <div className="space-y-3">
                {mockAnalytics.productCategories.map(cat => (
                  <div key={cat.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                        {cat.name}
                      </span>
                      <span className="font-bold">{cat.percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${cat.percentage}%`, backgroundColor: cat.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Route Graphic Widget (4 Cols, PDF Page 4 Route to New York) */}
            <div className="lg:col-span-4 bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-sm flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] uppercase font-bold text-sky-400 tracking-wider">Fast Transit Route</span>
                  <span className="text-xs font-mono font-bold bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded border border-sky-400/30">
                    #SH8743921
                  </span>
                </div>

                <div className="space-y-4 my-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Origin Dispatch</p>
                      <p className="text-sm font-bold text-white">San Francisco, CA, USA</p>
                    </div>
                  </div>

                  <div className="h-6 w-0.5 bg-dashed border-l border-sky-500/40 ml-4" />

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Destination Delivery</p>
                      <p className="text-sm font-bold text-white">New York, NY, USA</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Current Waypoint: <strong className="text-white">Denver Cargo Hub</strong></span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <Radio className="w-3.5 h-3.5 animate-pulse" /> On Schedule
                </span>
              </div>
            </div>

            {/* Shipment Alerts (PDF Page 4: "12 Days Overdue", 5, 4, 3 Tabs, 5 Cols) */}
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Shipment Alerts</h3>
                  <p className="text-xs text-rose-600 font-semibold flex items-center gap-1 mt-0.5">
                    <AlertTriangle className="w-3.5 h-3.5" /> 12 Active Delays / Overdue
                  </p>
                </div>

                <div className="flex gap-1 bg-slate-100 p-1 rounded-lg text-xs font-bold">
                  <span className="px-2 py-0.5 bg-rose-500 text-white rounded">5</span>
                  <span className="px-2 py-0.5 bg-amber-500 text-white rounded">4</span>
                  <span className="px-2 py-0.5 bg-sky-500 text-white rounded">3</span>
                </div>
              </div>

              <div className="space-y-2.5">
                {mockAnalytics.alerts.map(alert => (
                  <div
                    key={alert.id}
                    className="p-3 rounded-xl border border-slate-100 hover:border-slate-200 bg-slate-50/50 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        alert.severity === 'high' ? 'bg-rose-100 text-rose-600' :
                        alert.severity === 'medium' ? 'bg-amber-100 text-amber-600' :
                        'bg-sky-100 text-sky-600'
                      }`}>
                        <ShieldAlert className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-xs">{alert.title}</p>
                        <p className="text-[10px] text-slate-400">{alert.location} • {alert.time}</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono font-bold text-slate-600 bg-white px-2 py-1 rounded border border-slate-200">
                      {alert.code}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Shipments Table & Activity Feed */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Recent Shipments (8 Cols) */}
            <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-sm">Recent Shipments</h3>
                <span className="text-xs text-sky-600 font-semibold cursor-pointer hover:underline">View All &rarr;</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-semibold">
                    <tr>
                      <th className="pb-3">Tracking ID</th>
                      <th className="pb-3">Sender / Receiver</th>
                      <th className="pb-3">Carrier</th>
                      <th className="pb-3">Route</th>
                      <th className="pb-3">Shipping Date</th>
                      <th className="pb-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {shipments.slice(0, 5).map(s => (
                      <tr key={s.id || s.trackingNumber} className="hover:bg-slate-50/80 transition">
                        <td className="py-3 font-bold font-mono text-slate-900">#{s.trackingNumber}</td>
                        <td className="py-3">
                          <p className="font-semibold text-slate-800">{s.receiverName}</p>
                          <p className="text-[10px] text-slate-400">{s.senderName}</p>
                        </td>
                        <td className="py-3 font-medium text-slate-600">{s.carrier || 'FedEx'}</td>
                        <td className="py-3 text-slate-500">{s.originCity} → {s.destinationCity}</td>
                        <td className="py-3 text-slate-500">
                          {new Date(s.createdAt || Date.now()).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                        </td>
                        <td className="py-3 text-right">
                          <ShipmentStatusBadge status={s.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Activity Feed (4 Cols) */}
            <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-sm">Recent Activity</h3>

              <div className="space-y-3.5">
                {mockAnalytics.recentActivity.map(act => (
                  <div key={act.id} className="flex items-start gap-3 text-xs">
                    <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      {act.user.slice(1, 3).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-700 leading-snug">
                        <strong className="text-slate-900">{act.user}</strong> {act.action}
                      </p>
                      <span className="text-[10px] text-slate-400">{act.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      <CreateShipmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreate}
      />
    </div>
  )
}
