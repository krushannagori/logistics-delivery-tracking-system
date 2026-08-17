import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import LiveRouteTracking from './pages/LiveRouteTracking'
import ShipmentAnalytics from './pages/ShipmentAnalytics'
import VaultManagementConsole from './pages/VaultManagementConsole'
import CustomerTrackingPortal from './pages/CustomerTrackingPortal'
import Shipments from './pages/Shipments'
import Agents from './pages/Agents'
import Login from './pages/Login'
import Register from './pages/Register'

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Core PDF Screens */}
        <Route path="/" element={<Navigate to="/live-tracking" replace />} />
        <Route path="/live-tracking" element={<LiveRouteTracking />} />
        <Route path="/analytics" element={<ShipmentAnalytics />} />
        <Route path="/vault-console" element={<VaultManagementConsole />} />
        <Route path="/customer-portal" element={<CustomerTrackingPortal />} />

        {/* Supporting Pages */}
        <Route path="/shipments" element={<Shipments />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/live-tracking" replace />} />
      </Routes>
    </Router>
  )
}
