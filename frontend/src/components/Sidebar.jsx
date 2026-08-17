import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Navigation,
  BarChart3,
  Package,
  Users,
  ShieldAlert,
  Search,
  ExternalLink,
  Layers,
  Radio,
  Github,
  CheckCircle,
  Truck
} from 'lucide-react'

export default function Sidebar() {
  const navItems = [
    {
      label: 'Live Route Tracking',
      to: '/live-tracking',
      icon: Navigation,
      badge: 'Live',
      badgeColor: 'bg-emerald-500 text-white'
    },
    {
      label: 'Shipment Analytics',
      to: '/analytics',
      icon: BarChart3,
      badge: 'SHIPNOW',
      badgeColor: 'bg-sky-500/10 text-sky-600'
    },
    {
      label: 'Management Console',
      to: '/vault-console',
      icon: Layers,
      badge: 'VAULT',
      badgeColor: 'bg-amber-500/10 text-amber-600'
    },
    {
      label: 'Customer Portal',
      to: '/customer-portal',
      icon: Search,
      badge: 'Public',
      badgeColor: 'bg-indigo-500/10 text-indigo-600'
    },
    {
      label: 'All Shipments',
      to: '/shipments',
      icon: Package
    },
    {
      label: 'Delivery Agents',
      to: '/agents',
      icon: Users
    }
  ]

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-screen flex flex-col justify-between border-r border-slate-800 shrink-0 select-none">
      {/* Brand Header */}
      <div>
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/20">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-white tracking-tight text-base block">LOGIX TRACK</span>
              <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Enterprise v1.0</span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 space-y-1.5">
          <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">Core Dashboards</p>
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                )}
              </NavLink>
            )
          })}
        </nav>
      </div>

      {/* Footer / User Profile & GitHub */}
      <div className="p-4 border-t border-slate-800 space-y-3">
        {/* Microservices & Jetty Pill */}
        <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/60">
          <div className="flex items-center justify-between text-xs text-slate-300 font-semibold mb-1">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Jetty Microservices
            </span>
            <span className="text-[10px] text-slate-400">Java 21</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-snug">
            Eureka, Gateway, Auth, Shipment & Tracking STOMP WebSocket
          </p>
        </div>

        {/* User Card */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center border border-indigo-400/40">
              KN
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold text-white leading-tight">Krishna Nagori</p>
              <p className="text-[10px] text-slate-400">@krushannagori</p>
            </div>
          </div>
          <a
            href="https://github.com/krushannagori/logistics-delivery-tracking-system"
            target="_blank"
            rel="noreferrer"
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
            title="View on GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>
      </div>
    </aside>
  )
}
