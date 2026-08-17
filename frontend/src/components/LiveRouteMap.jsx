import React, { useState, useEffect } from 'react'
import { Navigation, MapPin, Truck, CheckCircle2, Clock, Compass, ShieldCheck } from 'lucide-react'

export default function LiveRouteMap({ activeShipment, simulatedProgress = 65 }) {
  const [pulse, setPulse] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => setPulse(p => !p), 1500)
    return () => clearInterval(interval)
  }, [])

  const shipment = activeShipment || {
    trackingNumber: '294846',
    originCity: 'Los Angeles, CA',
    destinationCity: 'Phoenix, AZ',
    driverName: 'Mitchel',
    truckNumber: 'Freightliner M2 #778',
    status: 'IN_TRANSIT',
    carrier: 'FedEx Express'
  }

  // Simulated GPS waypoints along LA to Phoenix route
  const waypoints = [
    { x: 15, y: 72, name: 'Los Angeles, CA (Origin)', status: 'completed', time: '06:18 PM' },
    { x: 38, y: 64, name: 'Barstow Sorting Facility', status: 'completed', time: '10:45 PM' },
    { x: 62, y: 52, name: 'Needles Checkpoint / I-40', status: 'completed', time: '03:15 AM' },
    { x: 75, y: 44, name: 'Current Live GPS Ping', status: 'active', time: 'Live (68 MPH)' },
    { x: 88, y: 35, name: 'Phoenix Metro Gateway', status: 'upcoming', time: 'ETA 04:30 PM' },
    { x: 93, y: 28, name: 'Phoenix Central Hub (Dest)', status: 'upcoming', time: 'ETA 05:24 PM' }
  ]

  // Driver vehicle current position
  const vehiclePos = { x: 75, y: 44 }

  return (
    <div className="relative w-full h-full min-h-[460px] bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col justify-between p-6 select-none font-sans">
      {/* Dynamic Map Grid Background / Satellite styling */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#38bdf8 1px, transparent 1px), radial-gradient(#64748b 1px, #0f172a 1px)',
          backgroundSize: '40px 40px',
          backgroundPosition: '0 0, 20px 20px'
        }}
      />

      {/* Top Map Controls & HUD */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 bg-slate-800/80 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-700/60 shadow-lg">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Live Route Telemetry</span>
            <p className="text-sm font-bold text-white flex items-center gap-2">
              <span>{shipment.trackingNumber}</span>
              <span className="text-xs text-sky-400 font-medium">({shipment.originCity} → {shipment.destinationCity})</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-slate-800/80 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-700/60 shadow-lg text-xs">
          <div className="flex items-center gap-1.5 text-slate-300">
            <Compass className="w-4 h-4 text-sky-400 animate-spin-slow" />
            <span>Heading: <strong className="text-white">East-SE (112°)</strong></span>
          </div>
          <div className="h-4 w-px bg-slate-700" />
          <div className="flex items-center gap-1.5 text-slate-300">
            <Truck className="w-4 h-4 text-emerald-400" />
            <span>Speed: <strong className="text-white">68 mph</strong></span>
          </div>
          <div className="h-4 w-px bg-slate-700" />
          <div className="flex items-center gap-1.5 text-slate-300">
            <Clock className="w-4 h-4 text-amber-400" />
            <span>ETA: <strong className="text-white">Today 05:24 PM</strong></span>
          </div>
        </div>
      </div>

      {/* Center Route Graphics Overlay */}
      <div className="relative z-10 flex-1 my-6 w-full flex items-center justify-center">
        <svg className="w-full h-full min-h-[300px]" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Base Route Path (dashed road) */}
          <path
            d="M 15 72 Q 40 75, 62 52 T 93 28"
            fill="none"
            stroke="#334155"
            strokeWidth="2.5"
            strokeDasharray="2,2"
          />

          {/* Completed Segment Glow */}
          <path
            d="M 15 72 Q 40 75, 62 52 T 75 44"
            fill="none"
            stroke="url(#routeGradient)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
            <radialGradient id="radarGlow">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Waypoints Pins */}
          {waypoints.map((wp, idx) => (
            <g key={idx} className="cursor-pointer group">
              {wp.status === 'completed' && (
                <circle cx={wp.x} cy={wp.y} r="1.8" fill="#38bdf8" stroke="#0f172a" strokeWidth="0.8" />
              )}
              {wp.status === 'upcoming' && (
                <circle cx={wp.x} cy={wp.y} r="1.6" fill="#64748b" stroke="#0f172a" strokeWidth="0.8" />
              )}
              {wp.status === 'active' && (
                <>
                  <circle cx={wp.x} cy={wp.y} r="6" fill="url(#radarGlow)" className="animate-ping" />
                  <circle cx={wp.x} cy={wp.y} r="2.8" fill="#10b981" stroke="#ffffff" strokeWidth="1" />
                </>
              )}
            </g>
          ))}
        </svg>

        {/* Live Truck Marker Popover */}
        <div 
          className="absolute z-20 transition-all duration-700 flex flex-col items-center pointer-events-none"
          style={{ left: `${vehiclePos.x}%`, top: `${vehiclePos.y}%`, transform: 'translate(-50%, -100%)' }}
        >
          <div className="bg-emerald-500 text-slate-950 font-bold px-3 py-1.5 rounded-lg shadow-xl text-xs flex items-center gap-1.5 whitespace-nowrap mb-2 animate-bounce">
            <Truck className="w-3.5 h-3.5" />
            <span>Driver {shipment.driverName || 'Mitchel'} ({shipment.truckNumber || '#778'})</span>
          </div>
          <div className="w-3 h-3 bg-emerald-400 rotate-45 -mt-3 shadow-lg" />
        </div>

        {/* Origin Marker */}
        <div 
          className="absolute z-10 flex flex-col items-center"
          style={{ left: '15%', top: '72%', transform: 'translate(-50%, -100%)' }}
        >
          <div className="bg-slate-800/90 text-sky-400 text-[11px] font-semibold px-2.5 py-1 rounded-md border border-slate-700 shadow whitespace-nowrap mb-1">
            📍 {shipment.originCity || 'Los Angeles'}
          </div>
        </div>

        {/* Destination Marker */}
        <div 
          className="absolute z-10 flex flex-col items-center"
          style={{ left: '93%', top: '28%', transform: 'translate(-50%, -100%)' }}
        >
          <div className="bg-slate-800/90 text-emerald-400 text-[11px] font-semibold px-2.5 py-1 rounded-md border border-slate-700 shadow whitespace-nowrap mb-1">
            🏁 {shipment.destinationCity || 'Phoenix'}
          </div>
        </div>
      </div>

      {/* Bottom Live Route Status & Waypoints Flow */}
      <div className="relative z-10 bg-slate-800/80 backdrop-blur-md p-4 rounded-xl border border-slate-700/60 shadow-lg">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">1</div>
            <div>
              <p className="text-white font-medium">Origin Dispatched</p>
              <p className="text-slate-400 text-[11px]">LA Depot • 06:18 PM</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">2</div>
            <div>
              <p className="text-white font-medium">Sorting Completed</p>
              <p className="text-slate-400 text-[11px]">Barstow Hub • 10:45 PM</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">3</div>
            <div>
              <p className="text-emerald-400 font-semibold flex items-center gap-1">
                Active Transit <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              </p>
              <p className="text-slate-400 text-[11px]">Highway I-40 East</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-slate-700/40 text-slate-400 flex items-center justify-center font-bold">4</div>
            <div>
              <p className="text-slate-300 font-medium">Scheduled Handover</p>
              <p className="text-slate-400 text-[11px]">Phoenix Hub • 05:24 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
