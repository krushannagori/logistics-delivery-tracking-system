import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import { mockDeliveryAgents } from '../data/mockData'
import {
  Users,
  Truck,
  Phone,
  Mail,
  Star,
  CheckCircle2,
  Clock,
  Shield,
  Plus,
  Search,
  MapPin
} from 'lucide-react'

export default function Agents() {
  const [agents, setAgents] = useState(mockDeliveryAgents)
  const [search, setSearch] = useState('')

  const filtered = agents.filter(a =>
    !search ||
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.vehicle.toLowerCase().includes(search.toLowerCase()) ||
    a.activeRoute.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex bg-slate-50 min-h-screen font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="p-8 space-y-6 flex-1">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">Delivery Agents & Fleet Crew</h1>
              <p className="text-xs text-slate-500">
                Active driver telemetry, vehicle assignment, performance ratings, and dispatch coverage.
              </p>
            </div>

            <button
              onClick={() => alert('New Agent Registration Modal')}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow transition"
            >
              <Plus className="w-4 h-4" />
              <span>+ Onboard Driver</span>
            </button>
          </div>

          {/* Search bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between gap-4">
            <div className="relative w-full max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search agent name, vehicle, or route..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>
            <span className="text-xs font-bold text-slate-500">{filtered.length} Agents Listed</span>
          </div>

          {/* Agents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(agent => (
              <div key={agent.id} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white font-bold text-base flex items-center justify-center shadow">
                      {agent.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">{agent.name}</h3>
                      <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-sky-500" /> {agent.activeRoute}
                      </span>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    agent.status === 'ON_DUTY' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                    agent.status === 'IN_TRANSIT' ? 'bg-sky-50 text-sky-700 border border-sky-200' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {agent.status.replaceAll('_', ' ')}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <Truck className="w-3.5 h-3.5" /> Assigned Rig:
                    </span>
                    <strong className="text-slate-800">{agent.vehicle}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Completed Today:
                    </span>
                    <strong className="text-slate-800">{agent.completedToday} Deliveries</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> Rating:
                    </span>
                    <strong className="text-slate-800">{agent.rating} / 5.0</strong>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <a
                    href={`tel:${agent.phone.replace(/[^0-9]/g, '')}`}
                    className="text-sky-600 hover:text-sky-700 font-semibold flex items-center gap-1"
                  >
                    <Phone className="w-3.5 h-3.5" /> {agent.phone}
                  </a>
                  <a
                    href={`mailto:${agent.email}`}
                    className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
