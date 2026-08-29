import React from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Zap,
  Activity,
  BarChart3,
  Wrench,
  CreditCard,
  Car,
  MapPin,
  Leaf,
  Settings,
  HelpCircle,
  CircleUserRound,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useState } from "react";

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const mainNavigation = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Charging Stations",
      path: "/charging-stations",
      icon: Zap,
    },
    {
      name: "Live Charging",
      path: "/live-charging",
      icon: Activity,
    },
    {
      name: "Energy Analytics",
      path: "/energy-analytics",
      icon: BarChart3,
    },
    {
      name: "Maintenance",
      path: "/maintenance",
      icon: Wrench,
    },
    {
      name: "Payments",
      path: "/payments",
      icon: CreditCard,
    },
    {
      name: "Vehicles",
      path: "/vehicles",
      icon: Car,
    },
  ];

  return (
    <aside className={`sidebar ${collapsed ? "sidebar-collapsed" : ""}`}>
      <div className="sidebar-brand">
        <div className="brand-logo">
          <Zap size={22} fill="currentColor" />
        </div>

        {!collapsed && (
          <div className="brand-text">
            <span className="brand-name">AURORA</span>
            <span className="brand-subtitle">EV NETWORK</span>
          </div>
        )}
      </div>

      <div className="sidebar-section">
        {!collapsed && <div className="sidebar-label">MAIN MENU</div>}

        <nav className="sidebar-nav">
          {mainNavigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
                title={collapsed ? item.name : ""}
              >
                <Icon size={20} />

                {!collapsed && <span>{item.name}</span>}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-section sidebar-secondary">
        {!collapsed && <div className="sidebar-label">NETWORK</div>}

        <NavLink
          to="/charging-stations"
          className="sidebar-link"
          title={collapsed ? "Locations" : ""}
        >
          <MapPin size={20} />
          {!collapsed && <span>Locations</span>}
        </NavLink>

        <NavLink
          to="/energy-analytics"
          className="sidebar-link"
          title={collapsed ? "Sustainability" : ""}
        >
          <Leaf size={20} />
          {!collapsed && <span>Sustainability</span>}
        </NavLink>
      </div>

      <div className="sidebar-bottom">
        <div className="user-mini">
          <div className="user-avatar">
            <CircleUserRound size={22} />
          </div>

          {!collapsed && (
            <div className="user-info">
              <strong>EV Admin</strong>
              <span>Network Manager</span>
            </div>
          )}
        </div>

        {!collapsed && (
          <button className="sidebar-bottom-button">
            <Settings size={18} />
          </button>
        )}

        <button
          className="collapse-button"
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight size={18} />
          ) : (
            <ChevronLeft size={18} />
          )}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;