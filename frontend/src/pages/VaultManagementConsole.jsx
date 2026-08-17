import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import StatCard from '../components/StatCard'
import ShipmentStatusBadge from '../components/ShipmentStatusBadge'
import CreateShipmentModal from '../components/CreateShipmentModal'
import { mockVaultStats, mockShipments } from '../data/mockData'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import {
  Package,
  ShoppingCart,
  DollarSign,
  MapPin,
  TrendingUp,
  Plus,
  Search,
  Filter,
  Truck,
  CheckCircle2,
  Clock,
  Phone,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  ChevronRight
} from 'lucide-react'

export default function VaultManagementConsole() {
  const [shipments, setShipments] = useState(mockShipments)
  const [timeRange, setTimeRange] = useState('monthly')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [tableSearch, setTableSearch] = useState('')

  const handleCreate = (newShipment) => {
    setShipments([newShipment, ...shipments])
  }

  const filteredShipments = shipments.filter(s =>
    !tableSearch ||
    s.trackingNumber.toLowerCase().includes(tableSearch.toLowerCase()) ||
    s.senderName.toLowerCase().includes(tableSearch.toLowerCase()) ||
    s.receiverName.toLowerCase().includes(tableSearch.toLowerCase()) ||
    s.truckNumber?.toLowerCase().includes(tableSearch.toLowerCase())
  )

  const successData = [
    { name: 'Success Rate', value: 82, color: '#10b981' },
    { name: 'Remaining', value: 18, color: '#e2e8f0' }
  ]

  const returnData = [
    { name: 'Return Rate', value: 18, color: '#f43f5e' },
    { name: 'Non-Return', value: 82, color: '#e2e8f0' }
  ]

  return (
    <div className="flex bg-slate-50 min-h-screen font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onOpenNewShipment={() => setIsModalOpen(true)} />

        <main className="p-8 space-y-8 flex-1">
          {/* Header Banner (PDF Page 5: "vault" & Enterprise Shipment) */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-1 rounded-md bg-amber-500 text-slate-950 font-black text-xs tracking-wider uppercase flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" /> VAULT HUB
                </span>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">Shipment Management Console</h1>
              </div>
              <p className="text-xs text-slate-500">
                Centralized mission control for multi-fleet operations, driver check-ins, transit costs, and SLA throughput.
              </p>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow transition"
            >
              <Plus className="w-4 h-4" />
              <span>+ Add New Shipment</span>
            </button>
          </div>

          {/* Top 4 Stat Cards (PDF Page 5) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-md">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Shipment</span>
                <div className="w-8 h-8 rounded-lg bg-slate-800 text-amber-400 flex items-center justify-center">
                  <Package className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-2xl font-black text-white mb-1">25,067</h3>
              <p className="text-[11px] text-emerald-400 font-semibold">+14.2% Since Last Month</p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Shipment Under Order</span>
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <ShoppingCart className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-1">20,215</h3>
              <p className="text-[11px] text-emerald-600 font-semibold">+9.4% In Active Transit</p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Shipment Cost / Order</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <DollarSign className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-1">$15</h3>
              <p className="text-[11px] text-slate-400">+$0.28 vs Prior Period</p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Moving in Destination</span>
                <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-1">1,960</h3>
              <p className="text-[11px] text-sky-600 font-semibold">+2.1% Final-Mile Delivery</p>
            </div>
          </div>

          {/* Middle Row: Progress Chart (5 Cols) + Success/Return Donuts (3 Cols) + Shipment on Road (2 Cols) + Driver Profile (2 Cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Shipment Progress Chart (5 Cols, Peak callout 31,000) */}
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Shipment Progress Chart</h3>
                  <p className="text-xs text-slate-400">Weekly throughput volume</p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="bg-slate-900 text-amber-400 text-xs font-bold px-2.5 py-1 rounded-lg">
                    Peak: 31,000
                  </div>
                  <div className="flex bg-slate-100 p-0.5 rounded-lg text-xs">
                    <button
                      onClick={() => setTimeRange('monthly')}
                      className={`px-2 py-0.5 rounded font-medium ${timeRange === 'monthly' ? 'bg-white shadow-sm font-bold text-slate-900' : 'text-slate-500'}`}
                    >
                      Monthly
                    </button>
                    <button
                      onClick={() => setTimeRange('weekly')}
                      className={`px-2 py-0.5 rounded font-medium ${timeRange === 'weekly' ? 'bg-white shadow-sm font-bold text-slate-900' : 'text-slate-500'}`}
                    >
                      Weekly
                    </button>
                  </div>
                </div>
              </div>

              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockVaultStats.progressTrend}>
                    <defs>
                      <linearGradient id="vaultGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="time" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="volume" stroke="#d97706" strokeWidth={3} fill="url(#vaultGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Success Rate & Return Rate Donuts (3 Cols, PDF Page 5: 82% & 18%) */}
            <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
              <h3 className="font-bold text-slate-900 text-sm mb-2">Quality Ratios</h3>

              <div className="grid grid-cols-2 gap-3 my-auto">
                <div className="flex flex-col items-center">
                  <div className="relative w-24 h-24 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={successData} innerRadius={28} outerRadius={40} dataKey="value" startAngle={90} endAngle={-270}>
                          {successData.map((e, idx) => (
                            <Cell key={`scell-${idx}`} fill={e.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-sm font-black text-slate-900">82%</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-slate-700 mt-1">Success Rate</span>
                  <span className="text-[10px] text-emerald-600 font-semibold">+5% Since Last Mo</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="relative w-24 h-24 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={returnData} innerRadius={28} outerRadius={40} dataKey="value" startAngle={90} endAngle={-270}>
                          {returnData.map((e, idx) => (
                            <Cell key={`rcell-${idx}`} fill={e.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-sm font-black text-rose-600">18%</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-slate-700 mt-1">Return Rate</span>
                  <span className="text-[10px] text-rose-500 font-semibold">-2% Defect Target</span>
                </div>
              </div>
            </div>

            {/* Shipment On Road (2 Cols, PDF Page 5: 200 On Route) */}
            <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">Shipment On Road</h3>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-2xl font-black text-slate-900">200</span>
                  <span className="text-xs text-sky-600 font-semibold">On Route</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 text-[11px]">Ongoing Road:</span>
                    <strong className="text-slate-800">100</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 text-[11px]">Stand-Beside:</span>
                    <strong className="text-slate-800">40</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 text-[11px]">Near Destination:</span>
                    <strong className="text-slate-800">60</strong>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-center">
                <Truck className="w-8 h-8 text-amber-500 animate-pulse" />
              </div>
            </div>

            {/* Live Delivery Tracking & Driver Mitchel Profile (2 Cols, PDF Page 5: Driver Mitchel #304370) */}
            <div className="lg:col-span-2 bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase text-amber-400 tracking-wider">Live Driver</span>
                  <span className="text-[10px] font-mono bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">#304370</span>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center">
                    M
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-white">Mitchel</h4>
                    <p className="text-[10px] text-slate-400">Senior Carrier Driver</p>
                  </div>
                </div>

                <div className="space-y-2 text-[11px]">
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Checking (08:30 AM)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-amber-400 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                    <span>In Transit (11:15 AM)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Delivered (05:24 PM)</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Truck #778</span>
                <a href="tel:5554389210" className="text-sky-400 font-bold hover:underline">Contact</a>
              </div>
            </div>
          </div>

          {/* Bottom Table: Shipment Activities Status (PDF Page 5) */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Shipment Activities Status</h3>
                <p className="text-xs text-slate-400">Real-time order manifest & vehicle dispatch ledger</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search ID, item, truck..."
                    value={tableSearch}
                    onChange={(e) => setTableSearch(e.target.value)}
                    className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-sky-500 focus:outline-none"
                  />
                </div>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center gap-1.5 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Shipment
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-semibold">
                  <tr>
                    <th className="pb-3">Shipment ID</th>
                    <th className="pb-3">Date</th>
                    <th className="pb-3">Product / Consignee</th>
                    <th className="pb-3">Cost ($)</th>
                    <th className="pb-3">Assigned Truck</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredShipments.map(s => (
                    <tr key={s.id || s.trackingNumber} className="hover:bg-slate-50/80 transition">
                      <td className="py-3 font-bold font-mono text-slate-900">#{s.trackingNumber}</td>
                      <td className="py-3 text-slate-500">
                        {new Date(s.createdAt || Date.now()).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                      </td>
                      <td className="py-3">
                        <p className="font-semibold text-slate-800">{s.category || 'Electronics'}</p>
                        <p className="text-[10px] text-slate-400">To: {s.receiverName}</p>
                      </td>
                      <td className="py-3 font-bold text-slate-900">${(s.cost || 45).toFixed(2)}</td>
                      <td className="py-3 text-slate-600">{s.truckNumber || 'Truck #778'}</td>
                      <td className="py-3">
                        <ShipmentStatusBadge status={s.status} />
                      </td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => alert(`Viewing details for #${s.trackingNumber}`)}
                          className="text-sky-600 hover:text-sky-700 font-semibold text-xs inline-flex items-center gap-1"
                        >
                          Details <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
