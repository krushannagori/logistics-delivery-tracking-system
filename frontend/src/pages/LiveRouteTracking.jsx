import React, { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import LiveRouteMap from '../components/LiveRouteMap'
import ShipmentStatusBadge from '../components/ShipmentStatusBadge'
import CreateShipmentModal from '../components/CreateShipmentModal'
import { mockShipments, mockDeliveryAgents } from '../data/mockData'
import { getAllShipments } from '../services/shipmentService'
import { useLiveTracking } from '../hooks/useLiveTracking'
import {
  Navigation,
  Search,
  Truck,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Filter,
  CheckCircle2,
  Calendar,
  Layers,
  ChevronRight,
  Radio
} from 'lucide-react'

export default function LiveRouteTracking() {
  const [shipments, setShipments] = useState(mockShipments)
  const [selectedId, setSelectedId] = useState('294846')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    getAllShipments()
      .then(data => {
        if (data && data.length > 0) {
          setShipments(data)
        }
      })
      .catch(() => {
        // Fallback to mockShipments
      })
  }, [])

  const selectedShipment = shipments.find(s => s.trackingNumber === selectedId) || shipments[0]
  const liveUpdate = useLiveTracking(selectedId)

  const filteredShipments = shipments.filter(s => {
    const matchesFilter = statusFilter === 'ALL' || s.status === statusFilter
    const matchesSearch = !searchQuery || 
      s.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.receiverName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.destinationCity?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const statuses = [
    { key: 'ALL', label: 'All Routes' },
    { key: 'ORDER_RECEIVED', label: 'Order Received' },
    { key: 'PICKED_UP', label: 'Picked Up' },
    { key: 'IN_TRANSIT', label: 'In Transit' },
    { key: 'OUT_FOR_DELIVERY', label: 'Out for Delivery' },
    { key: 'DELIVERED', label: 'Delivered' }
  ]

  const handleCreateShipment = (newShipment) => {
    setShipments([newShipment, ...shipments])
    setSelectedId(newShipment.trackingNumber)
  }

  return (
    <div className="flex bg-slate-50 min-h-screen font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onOpenNewShipment={() => setIsModalOpen(true)} />

        <main className="p-8 space-y-6 flex-1 flex flex-col">
          {/* Header Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg">
                  <Navigation className="w-5 h-5" />
                </div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">Live Route Tracking Dashboard</h1>
              </div>
              <p className="text-xs text-slate-500">
                Real-time fleet operations, route polyline telemetry, ETA calculations, and WebSocket driver tracking.
              </p>
            </div>

            {/* Status Filter Stepper (Matching PDF Page 3 Bottom Filter) */}
            <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 shadow-sm overflow-x-auto max-w-full">
              {statuses.map(st => (
                <button
                  key={st.key}
                  onClick={() => setStatusFilter(st.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                    statusFilter === st.key
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Main 2-Column Grid (Map on Left, Delivery Schedule Panel on Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
            {/* Live Map Area (8 Cols) */}
            <div className="lg:col-span-8 flex flex-col space-y-4">
              <div className="flex-1 min-h-[480px]">
                <LiveRouteMap activeShipment={selectedShipment} />
              </div>

              {/* Active Shipment Detail Bar */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-black text-lg">
                    {selectedShipment.trackingNumber.slice(-3)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-bold text-slate-900 text-sm">{selectedShipment.trackingNumber}</span>
                      <ShipmentStatusBadge status={liveUpdate?.status || selectedShipment.status} />
                    </div>
                    <p className="text-xs text-slate-500">
                      {selectedShipment.originCity || 'Los Angeles, CA'} → {selectedShipment.destinationCity || 'Phoenix, AZ'} • Carrier: <strong className="text-slate-700">{selectedShipment.carrier || 'FedEx Express'}</strong>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px]">Assigned Driver</span>
                    <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-sky-500" />
                      {selectedShipment.driverName || 'Mitchel'}
                    </span>
                  </div>

                  <div className="h-8 w-px bg-slate-200" />

                  <div>
                    <span className="text-slate-400 block text-[11px]">Target ETA</span>
                    <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      {new Date(selectedShipment.estimatedDelivery || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <div className="h-8 w-px bg-slate-200" />

                  <div>
                    <span className="text-slate-400 block text-[11px]">Freight Category</span>
                    <span className="font-semibold text-indigo-600">
                      {selectedShipment.category || 'Electronics'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Delivery Schedule Panel (PDF Page 3: "Delivery Schedule", 4 Cols) */}
            <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-sky-600" />
                    <h2 className="font-bold text-slate-900 text-sm">Delivery Schedule</h2>
                  </div>
                  <span className="text-[11px] font-bold bg-sky-50 text-sky-700 px-2 py-0.5 rounded-full">
                    {filteredShipments.length} Active
                  </span>
                </div>

                {/* Schedule Search */}
                <div className="my-3">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search schedule / package ID..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-sky-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Package Schedule List */}
                <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                  {filteredShipments.map(s => {
                    const isSelected = s.trackingNumber === selectedId
                    return (
                      <div
                        key={s.id || s.trackingNumber}
                        onClick={() => setSelectedId(s.trackingNumber)}
                        className={`p-3.5 rounded-xl border transition cursor-pointer ${
                          isSelected
                            ? 'bg-sky-50/80 border-sky-300 shadow-sm'
                            : 'bg-white hover:bg-slate-50 border-slate-100'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                            <Package className="w-3.5 h-3.5 text-slate-400" />
                            #{s.trackingNumber}
                          </span>
                          <span className="text-[11px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                            <Clock className="w-3 h-3 text-amber-500" />
                            ETA 13:{25 + (s.id * 5) % 35}
                          </span>
                        </div>

                        <p className="text-[11px] text-slate-600 line-clamp-1 mb-2">
                          To: <strong className="text-slate-800">{s.receiverName}</strong> ({s.destinationCity || 'Destination'})
                        </p>

                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-slate-500">Agent: <strong className="text-slate-700">{s.driverName || 'Mitchel'}</strong></span>
                          <ShipmentStatusBadge status={s.status} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Quick Driver Contact Box */}
              <div className="bg-slate-900 text-white p-4 rounded-xl space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-300">Live Agent Hotline</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <p className="text-xs font-bold text-white">Driver Mitchel</p>
                    <p className="text-[10px] text-slate-400">+1 (555) 438-9210</p>
                  </div>
                  <a
                    href="tel:5554389210"
                    className="p-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white transition flex items-center gap-1 text-[11px] font-semibold"
                  >
                    <Phone className="w-3.5 h-3.5" /> Call
                  </a>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <CreateShipmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateShipment}
      />
    </div>
  )
}
