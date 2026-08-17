import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import ShipmentStatusBadge from '../components/ShipmentStatusBadge'
import { trackShipment } from '../services/shipmentService'
import { useLiveTracking } from '../hooks/useLiveTracking'
import { Search } from 'lucide-react'

export default function LiveTracking() {
  const [query, setQuery] = useState('')
  const [trackingNumber, setTrackingNumber] = useState(null)
  const [shipment, setShipment] = useState(null)
  const [error, setError] = useState('')

  const liveUpdate = useLiveTracking(trackingNumber)

  const handleSearch = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const result = await trackShipment(query.trim())
      setShipment(result)
      setTrackingNumber(result.trackingNumber)
    } catch {
      setShipment(null)
      setTrackingNumber(null)
      setError('No shipment found for that tracking number.')
    }
  }

  const displayStatus = liveUpdate?.status || shipment?.status

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-1">Live Tracking</h1>
        <p className="text-slate-500 text-sm mb-6">
          Search a tracking number to subscribe to real-time WebSocket location and status updates.
        </p>

        <form onSubmit={handleSearch} className="flex gap-2 mb-6 max-w-md">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. SHP-1A2B3C4D"
            className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
          <button className="bg-brand-600 hover:bg-brand-700 text-white px-4 rounded-lg flex items-center gap-2 text-sm font-medium">
            <Search size={16} /> Track
          </button>
        </form>

        {error && <p className="text-sm text-red-600 mb-4">{error}</p>}

        {shipment && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 max-w-lg">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-lg font-semibold text-slate-800">{shipment.trackingNumber}</p>
                <p className="text-sm text-slate-500">To: {shipment.receiverName}, {shipment.receiverAddress}</p>
              </div>
              <ShipmentStatusBadge status={displayStatus} />
            </div>

            {liveUpdate && (
              <div className="bg-emerald-50 text-emerald-700 text-xs rounded-lg p-3">
                🔴 Live update received via WebSocket at {new Date(liveUpdate.timestamp).toLocaleTimeString()}
                {liveUpdate.latitude !== 0 && (
                  <> — lat {liveUpdate.latitude.toFixed(4)}, lng {liveUpdate.longitude.toFixed(4)}</>
                )}
              </div>
            )}
            {!liveUpdate && (
              <p className="text-xs text-slate-400">Waiting for live updates on this shipment...</p>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
