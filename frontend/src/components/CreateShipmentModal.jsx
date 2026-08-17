import React, { useState } from 'react'
import { X, Package, Truck, MapPin, DollarSign, UserCheck, CheckCircle } from 'lucide-react'

export default function CreateShipmentModal({ isOpen, onClose, onCreate }) {
  const [form, setForm] = useState({
    senderName: '',
    senderAddress: '',
    receiverName: '',
    receiverAddress: '',
    originCity: 'Los Angeles, CA',
    destinationCity: 'Phoenix, AZ',
    freightType: 'ROAD',
    category: 'Electronics',
    cost: 45.00,
    weightKg: 12.5,
    carrier: 'FedEx Express',
    driverName: 'Mitchel'
  })
  const [submitting, setSubmitting] = useState(false)

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const trackingNumber = 'SHP-' + Math.random().toString(36).substring(2, 9).toUpperCase()
      const newShipment = {
        ...form,
        trackingNumber,
        status: 'ORDER_RECEIVED',
        createdAt: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 3600 * 1000).toISOString()
      }
      await onCreate(newShipment)
      onClose()
    } catch (err) {
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-600 flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Create New Shipment</h3>
              <p className="text-[11px] text-slate-500">Dispatch enterprise freight order & assign delivery agent</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {/* Sender & Receiver Info */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Sender Name</label>
              <input
                required
                type="text"
                placeholder="e.g. Apex Tech LLC"
                value={form.senderName}
                onChange={(e) => setForm({ ...form, senderName: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Receiver Name</label>
              <input
                required
                type="text"
                placeholder="e.g. Phoenix Logistics"
                value={form.receiverName}
                onChange={(e) => setForm({ ...form, receiverName: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Origin City / Facility</label>
              <input
                required
                type="text"
                placeholder="e.g. Los Angeles, CA"
                value={form.originCity}
                onChange={(e) => setForm({ ...form, originCity: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Destination City</label>
              <input
                required
                type="text"
                placeholder="e.g. Phoenix, AZ"
                value={form.destinationCity}
                onChange={(e) => setForm({ ...form, destinationCity: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Full Delivery Address</label>
            <input
              required
              type="text"
              placeholder="e.g. 742 Evergreen Terrace, Phoenix, AZ 85001"
              value={form.receiverAddress}
              onChange={(e) => setForm({ ...form, receiverAddress: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />
          </div>

          {/* Freight Type, Category & Carrier */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Freight Type</label>
              <select
                value={form.freightType}
                onChange={(e) => setForm({ ...form, freightType: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
              >
                <option value="ROAD">Road Freight</option>
                <option value="OCEAN">Ocean Freight</option>
                <option value="AIR">Air Freight</option>
                <option value="RAIL">Rail Freight</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
              >
                <option value="Electronics">Electronics</option>
                <option value="Home & Kitchen">Home & Kitchen</option>
                <option value="Apparel">Apparel</option>
                <option value="Beauty & Health">Beauty & Health</option>
                <option value="Sports & Outdoors">Sports & Outdoors</option>
                <option value="Automotive">Automotive</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Cost ($ USD)</label>
              <input
                type="number"
                step="0.01"
                value={form.cost}
                onChange={(e) => setForm({ ...form, cost: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Assigned Agent & Carrier */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Assigned Agent</label>
              <select
                value={form.driverName}
                onChange={(e) => setForm({ ...form, driverName: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
              >
                <option value="Mitchel">Mitchel (Freightliner #778)</option>
                <option value="Sarah Jenkins">Sarah Jenkins (Van #204)</option>
                <option value="Alexander Vance">Alexander Vance (Volvo #109)</option>
                <option value="Elena Rostova">Elena Rostova (Sprinter #301)</option>
                <option value="Marcus Cole">Marcus Cole (Peterbilt #552)</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Carrier Partner</label>
              <select
                value={form.carrier}
                onChange={(e) => setForm({ ...form, carrier: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
              >
                <option value="FedEx Express">FedEx Express</option>
                <option value="DHL Global">DHL Global</option>
                <option value="UPS Freight">UPS Freight</option>
                <option value="Maersk Logistics">Maersk Logistics</option>
                <option value="BNSF Railway">BNSF Railway</option>
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-600 font-semibold hover:bg-slate-100 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-lg shadow transition flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              <span>{submitting ? 'Creating...' : 'Dispatch Shipment'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
