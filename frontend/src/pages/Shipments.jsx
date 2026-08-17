import React, { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import ShipmentStatusBadge from '../components/ShipmentStatusBadge'
import CreateShipmentModal from '../components/CreateShipmentModal'
import { mockShipments } from '../data/mockData'
import { getAllShipments, updateShipmentStatus } from '../services/shipmentService'
import {
  Package,
  Search,
  Filter,
  Plus,
  Truck,
  ArrowUpDown,
  Download,
  Calendar,
  CheckCircle2,
  RefreshCw,
  Eye
} from 'lucide-react'

export default function Shipments() {
  const [shipments, setShipments] = useState(mockShipments)
  const [filterStatus, setFilterStatus] = useState('ALL')
  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedShipment, setSelectedShipment] = useState(null)

  const fetchShipments = () => {
    getAllShipments()
      .then(data => {
        if (data && data.length > 0) setShipments(data)
      })
      .catch(() => {})
  }

  useEffect(() => {
    fetchShipments()
  }, [])

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateShipmentStatus(id, newStatus)
      setShipments(shipments.map(s => s.id === id ? { ...s, status: newStatus } : s))
    } catch {
      setShipments(shipments.map(s => s.id === id ? { ...s, status: newStatus } : s))
    }
  }

  const filtered = shipments.filter(s => {
    const matchStatus = filterStatus === 'ALL' || s.status === filterStatus
    const matchQuery = !search ||
      s.trackingNumber.toLowerCase().includes(search.toLowerCase()) ||
      s.receiverName?.toLowerCase().includes(search.toLowerCase()) ||
      s.senderName?.toLowerCase().includes(search.toLowerCase()) ||
      s.originCity?.toLowerCase().includes(search.toLowerCase()) ||
      s.destinationCity?.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchQuery
  })

  return (
    <div className="flex bg-slate-50 min-h-screen font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onOpenNewShipment={() => setIsModalOpen(true)} onRefresh={fetchShipments} />

        <main className="p-8 space-y-6 flex-1">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">Enterprise Shipment Operations</h1>
              <p className="text-xs text-slate-500">
                Manage logistics manifests, carrier dispatch, real-time lifecycle transitions, and document attachments.
              </p>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow transition"
            >
              <Plus className="w-4 h-4" />
              <span>+ Create Shipment</span>
            </button>
          </div>

          {/* Filters Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3 flex-1 max-w-md">
              <div className="relative w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter by tracking #, consignee, route..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-500">Status:</span>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-none"
              >
                <option value="ALL">All Statuses ({shipments.length})</option>
                <option value="ORDER_RECEIVED">Order Received</option>
                <option value="PICKED_UP">Picked Up</option>
                <option value="IN_TRANSIT">In Transit</option>
                <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                <option value="DELIVERED">Delivered</option>
                <option value="DELAYED">Delayed</option>
              </select>
            </div>
          </div>

          {/* Shipments Table */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/70 border-b border-slate-200 text-slate-400 uppercase text-[10px] font-semibold">
                  <tr>
                    <th className="px-6 py-4">Tracking Code</th>
                    <th className="px-6 py-4">Consignee (Receiver)</th>
                    <th className="px-6 py-4">Freight & Mode</th>
                    <th className="px-6 py-4">Route</th>
                    <th className="px-6 py-4">Driver / Truck</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filtered.map(s => (
                    <tr key={s.id || s.trackingNumber} className="hover:bg-slate-50/80 transition">
                      <td className="px-6 py-4 font-mono font-bold text-slate-900">
                        #{s.trackingNumber}
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-800">{s.receiverName}</p>
                        <p className="text-[10px] text-slate-400">{s.receiverAddress}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-slate-700 block">{s.category || 'General Cargo'}</span>
                        <span className="text-[10px] text-slate-400 uppercase">{s.freightType || 'ROAD'} • ${s.cost || 45}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        <p className="font-medium">{s.originCity || 'Origin'} → {s.destinationCity || 'Destination'}</p>
                        <p className="text-[10px] text-slate-400">Carrier: {s.carrier || 'FedEx'}</p>
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        <p className="font-semibold text-slate-800">{s.driverName || 'Mitchel'}</p>
                        <p className="text-[10px] text-slate-400">{s.truckNumber || 'Truck #778'}</p>
                      </td>
                      <td className="px-6 py-4">
                        <ShipmentStatusBadge status={s.status} />
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <select
                          value={s.status}
                          onChange={(e) => handleStatusChange(s.id, e.target.value)}
                          className="px-2 py-1 bg-slate-100 border border-slate-200 rounded text-[11px] font-semibold text-slate-700 focus:outline-none"
                        >
                          <option value="ORDER_RECEIVED">Received</option>
                          <option value="PICKED_UP">Picked Up</option>
                          <option value="IN_TRANSIT">In Transit</option>
                          <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                          <option value="DELIVERED">Delivered</option>
                          <option value="DELAYED">Delayed</option>
                        </select>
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
        onCreate={(newShipment) => setShipments([newShipment, ...shipments])}
      />
    </div>
  )
}
