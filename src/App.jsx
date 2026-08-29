import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import ChargingStations from "./pages/ChargingStations";
import EnergyAnalytics from "./pages/EnergyAnalytics";
import LiveCharging from "./pages/LiveCharging";
import Maintenance from "./pages/Maintenance";
import Payments from "./pages/Payments";
import Vehicles from "./pages/Vehicles";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="aurora-app">
        <div className="aurora-background">
          <div className="aurora-orb orb-one"></div>
          <div className="aurora-orb orb-two"></div>
          <div className="aurora-orb orb-three"></div>
          <div className="aurora-grid"></div>
        </div>

        <Sidebar />

        <main className="main-content">
          <Topbar />

          <div className="page-container">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route
                path="/charging-stations"
                element={<ChargingStations />}
              />
              <Route
                path="/energy-analytics"
                element={<EnergyAnalytics />}
              />
              <Route path="/live-charging" element={<LiveCharging />} />
              <Route path="/maintenance" element={<Maintenance />} />
              <Route path="/payments" element={<Payments />} />
              <Route path="/vehicles" element={<Vehicles />} />

              <Route
                path="*"
                element={<Navigate to="/dashboard" replace />}
              />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;