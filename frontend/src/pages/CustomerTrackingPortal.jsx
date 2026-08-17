import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import ShipmentStatusBadge from '../components/ShipmentStatusBadge'
import { mockShipments } from '../data/mockData'
import { trackShipment } from '../services/shipmentService'
import {
  Search,
  Package,
  MapPin,
  Clock,
  CheckCircle2,
  Download,
  CreditCard,
  Truck,
  ArrowRight,
  Smartphone,
  ShieldCheck,
  ChevronRight,
  Sparkles
} from 'lucide-react'

export default function CustomerTrackingPortal() {
  const [searchQuery, setSearchQuery] = useState('294846')
  const [activeShipment, setActiveShipment] = useState(mockShipments[0])
  const [loading, setLoading] = useState(false)
  const [paid, setPaid] = useState(false)

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    setLoading(true)
    try {
      const live = await trackShipment(searchQuery.trim())
      if (live) {
        setActiveShipment(live)
      } else {
        const found = mockShipments.find(s => s.trackingNumber.toLowerCase() === searchQuery.trim().toLowerCase())
        if (found) setActiveShipment(found)
      }
    } catch {
      const found = mockShipments.find(s => s.trackingNumber.toLowerCase() === searchQuery.trim().toLowerCase())
      if (found) setActiveShipment(found)
    } finally {
      setLoading(false)
    }
  }

  const s = activeShipment || mockShipments[0]
  const checkpoints = s.checkpoints || [
    { id: 1, date: '15 July 2026', time: '06:18pm', location: 'From Los Angeles', description: 'Order Received & Dispatched', completed: true },
    { id: 2, date: '18 July 2026', time: '07:00pm', location: 'Barstow Sorting Hub', description: 'Your package is in transit', completed: true },
    { id: 3, date: '20 July 2026', time: '03:15pm', location: 'Phoenix Central Depot', description: 'Delivered to the warehouse', completed: true },
    { id: 4, date: '21 July 2026', time: '05:24pm', location: 'Destination Phoenix', description: 'Out for Delivery / Final Handover', completed: false }
  ]

  return (
    <div className="flex bg-slate-50 min-h-screen font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="p-8 space-y-8 flex-1">
          {/* Search Header */}
          <div className="bg-gradient-to-r from-sky-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full text-sky-100">
                Customer Tracking Portal
              </span>
              <h1 className="text-3xl font-black tracking-tight">Track Your Shipment Lifecycle</h1>
              <p className="text-xs text-sky-100/90 leading-relaxed">
                Enter your parcel tracking code to view milestones, real-time GPS telemetry, delivery receipts, and live courier status.
              </p>
            </div>

            <form onSubmit={handleSearch} className="w-full md:w-auto flex gap-2 bg-white/10 p-2 rounded-2xl backdrop-blur-md border border-white/20">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g. 294846 or SH8743921"
                className="px-4 py-2.5 bg-white text-slate-800 rounded-xl text-xs font-semibold focus:outline-none w-56 placeholder-slate-400"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow"
              >
                <Search className="w-4 h-4" />
                <span>{loading ? 'Searching...' : 'Track'}</span>
              </button>
            </form>
          </div>

          {/* Main 2-Column Content (PDF Page 6: Left Timeline & Cost, Right Mobile Mockup) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Tracking History Details & Pricing (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Shipment Header Card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tracking Code</span>
                    <h2 className="text-2xl font-black text-slate-900 font-mono">#{s.trackingNumber}</h2>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold text-slate-500 block mb-1">
                      Delivery is scheduled <strong className="text-slate-800">21 July 05:24pm</strong>
                    </span>
                    <ShipmentStatusBadge status={s.status} />
                  </div>
                </div>

                {/* Timeline Checkpoints (PDF Page 6: Los Angeles -> Transit -> Warehouse -> Phoenix) */}
                <div className="py-2 space-y-6">
                  {checkpoints.map((cp, idx) => (
                    <div key={cp.id || idx} className="flex items-start gap-4 relative">
                      {idx !== checkpoints.length - 1 && (
                        <div
                          className={`absolute left-4 top-8 bottom-0 w-0.5 ${
                            cp.completed ? 'bg-sky-500' : 'bg-slate-200'
                          }`}
                        />
                      )}

                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 z-10 ${
                          cp.completed
                            ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
                            : 'bg-slate-100 text-slate-400 border border-slate-300'
                        }`}
                      >
                        {cp.completed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                      </div>

                      <div className="flex-1 bg-slate-50/70 hover:bg-slate-50 p-3.5 rounded-xl border border-slate-100 transition">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-slate-900 text-xs">{cp.location}</span>
                          <span className="text-[10px] font-medium text-slate-400">{cp.date} • {cp.time}</span>
                        </div>
                        <p className="text-xs text-slate-600">{cp.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing & Checkout Summary (PDF Page 6: Shipping $30, Pay Now) */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-wrap items-center justify-between gap-6">
                <div>
                  <span className="text-xs text-slate-400 block mb-0.5">Shipping Breakdown</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-slate-900">${(s.cost || 30).toFixed(2)}</span>
                    <span className="text-xs text-slate-500">(Includes Tax & Insurance)</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => alert(`Receipt for #${s.trackingNumber} downloaded!`)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" /> Download PDF
                  </button>

                  <button
                    onClick={() => setPaid(true)}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow ${
                      paid
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>{paid ? 'Payment Verified ✓' : 'Pay Now'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Mobile App Mockup (PDF Page 6) */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="w-full max-w-sm bg-slate-950 p-4 rounded-[42px] shadow-2xl border-4 border-slate-800 relative">
                {/* Mobile Camera Notch */}
                <div className="w-28 h-4 bg-slate-800 rounded-full mx-auto mb-3" />

                {/* Mobile Inner Screen */}
                <div className="bg-white rounded-[32px] overflow-hidden p-5 space-y-4 text-slate-900 text-xs">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                    <span>Logix Express</span>
                    <span className="text-emerald-600 font-bold">● Active Order</span>
                  </div>

                  {/* Courier Illustration / Hero Banner */}
                  <div className="bg-gradient-to-br from-sky-400 to-indigo-600 rounded-2xl p-5 text-white text-center space-y-2 relative overflow-hidden shadow-lg">
                    <div className="w-16 h-16 rounded-full bg-white/20 mx-auto flex items-center justify-center text-3xl shadow-inner animate-pulse">
                      🛵
                    </div>
                    <h4 className="font-extrabold text-sm leading-tight">Best delivery service at your fingertips</h4>
                    <p className="text-[10px] text-sky-100">A delivery ecosystem that puts speed, accuracy & tracking first.</p>
                  </div>

                  {/* Order Quick Card */}
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800">#{s.trackingNumber}</span>
                      <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded">In Transit</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>ETA Today:</span>
                      <strong className="text-slate-800">05:24 PM</strong>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>Driver:</span>
                      <strong className="text-slate-800">Mitchel (Truck #778)</strong>
                    </div>
                  </div>

                  {/* Mobile Action Button */}
                  <button
                    onClick={() => alert(`Connected to Driver Mitchel for #${s.trackingNumber}`)}
                    className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold text-center transition shadow"
                  >
                    Contact Courier Agent
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
