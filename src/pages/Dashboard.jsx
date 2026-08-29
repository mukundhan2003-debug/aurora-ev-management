import React from "react";

import {
  Zap,
  BatteryCharging,
  MapPin,
  Car,
  TrendingUp,
  Clock3,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  CheckCircle2,
} from "lucide-react";

import GlassCard from "../components/GlassCard";
import StatCard from "../components/StatCard";

function Dashboard() {
  const stations = [
    {
      name: "Aurora Central Hub",
      location: "Chennai Central",
      status: "Available",
      ports: "8 / 12",
      power: "180 kW",
    },
    {
      name: "Green Park Station",
      location: "Anna Nagar",
      status: "Charging",
      ports: "6 / 10",
      power: "150 kW",
    },
    {
      name: "Tech Valley Hub",
      location: "Taramani",
      status: "Available",
      ports: "4 / 8",
      power: "120 kW",
    },
    {
      name: "Coastal EV Point",
      location: "ECR",
      status: "Maintenance",
      ports: "2 / 8",
      power: "80 kW",
    },
  ];

  const activity = [
    {
      title: "Vehicle charging completed",
      description: "Tesla Model 3 • Aurora Central",
      time: "2 min ago",
      type: "success",
    },
    {
      title: "New charging session",
      description: "Hyundai IONIQ 5 • Green Park",
      time: "8 min ago",
      type: "charging",
    },
    {
      title: "Station maintenance scheduled",
      description: "Coastal EV Point",
      time: "24 min ago",
      type: "warning",
    },
  ];

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">AURORA EV NETWORK</span>
          <h1>Good morning, Admin</h1>
          <p>
            Monitor your EV infrastructure and energy network in real time.
          </p>
        </div>

        <div className="heading-actions">
          <button className="glass-button">
            <MapPin size={17} />
            Chennai Network
          </button>

          <button className="primary-button">
            <Zap size={17} />
            Start Session
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Active Stations"
          value="42"
          subtitle="3 under maintenance"
          icon={Zap}
          trend="+8.4%"
          accent="cyan"
        />

        <StatCard
          title="Active Sessions"
          value="128"
          subtitle="Currently charging"
          icon={BatteryCharging}
          trend="+12.6%"
          accent="purple"
        />

        <StatCard
          title="Energy Delivered"
          value="18.6 MWh"
          subtitle="Today"
          icon={Activity}
          trend="+6.2%"
          accent="green"
        />

        <StatCard
          title="Registered Vehicles"
          value="2,846"
          subtitle="Across the network"
          icon={Car}
          trend="+4.9%"
          accent="orange"
        />
      </div>

      <div className="dashboard-grid">
        <GlassCard
          className="energy-card"
          title="Energy Overview"
          subtitle="Network energy consumption"
          action={
            <button className="card-more">
              <MoreHorizontal size={20} />
            </button>
          }
        >
          <div className="energy-summary">
            <div>
              <span>Total Energy</span>
              <strong>18.6 MWh</strong>
            </div>

            <div className="energy-change">
              <ArrowUpRight size={16} />
              12.8%
            </div>
          </div>

          <div className="chart">
            <div className="chart-grid-lines">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>

            <svg
              className="energy-line"
              viewBox="0 0 700 220"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="energyGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="rgba(85,240,255,0.35)" />
                  <stop offset="100%" stopColor="rgba(85,240,255,0)" />
                </linearGradient>
              </defs>

              <path
                d="M0 175 C70 150, 80 165, 140 135 C205 102, 220 145, 275 112 C330 78, 350 115, 400 95 C455 73, 485 105, 525 65 C575 22, 600 75, 700 35 L700 220 L0 220 Z"
                fill="url(#energyGradient)"
              />

              <path
                d="M0 175 C70 150, 80 165, 140 135 C205 102, 220 145, 275 112 C330 78, 350 115, 400 95 C455 73, 485 105, 525 65 C575 22, 600 75, 700 35"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              />
            </svg>

            <div className="chart-labels">
              <span>06:00</span>
              <span>09:00</span>
              <span>12:00</span>
              <span>15:00</span>
              <span>18:00</span>
              <span>21:00</span>
            </div>
          </div>
        </GlassCard>

        <GlassCard
          title="Live Activity"
          subtitle="Latest network events"
          action={
            <button className="text-button">
              View all
              <ArrowUpRight size={15} />
            </button>
          }
        >
          <div className="activity-list">
            {activity.map((item, index) => (
              <div className="activity-item" key={index}>
                <div className={`activity-icon ${item.type}`}>
                  {item.type === "success" && (
                    <CheckCircle2 size={17} />
                  )}

                  {item.type === "charging" && (
                    <BatteryCharging size={17} />
                  )}

                  {item.type === "warning" && (
                    <Clock3 size={17} />
                  )}
                </div>

                <div className="activity-content">
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </div>

                <time>{item.time}</time>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassCard
        title="Charging Stations"
        subtitle="Real-time station availability"
        action={
          <button className="text-button">
            View stations
            <ArrowUpRight size={15} />
          </button>
        }
      >
        <div className="station-table">
          <div className="station-table-header">
            <span>Station</span>
            <span>Status</span>
            <span>Ports</span>
            <span>Power</span>
            <span></span>
          </div>

          {stations.map((station, index) => (
            <div className="station-row" key={index}>
              <div className="station-name">
                <div className="station-mini-icon">
                  <Zap size={16} />
                </div>

                <div>
                  <strong>{station.name}</strong>
                  <span>{station.location}</span>
                </div>
              </div>

              <div>
                <span
                  className={`status-pill ${station.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  <span></span>
                  {station.status}
                </span>
              </div>

              <strong>{station.ports}</strong>

              <span>{station.power}</span>

              <button className="row-more">
                <MoreHorizontal size={19} />
              </button>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

export default Dashboard;