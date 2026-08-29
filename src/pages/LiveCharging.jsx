import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Activity,
  BatteryCharging,
  Car,
  Clock3,
  Download,
  MapPin,
  MoreHorizontal,
  Pause,
  Play,
  RefreshCw,
  Search,
  Zap,
  X,
  CircleCheck,
} from "lucide-react";

import GlassCard from "../components/GlassCard";

const INITIAL_SESSIONS = [
  {
    id: 1,
    vehicle: "Tesla Model 3",
    registration: "TN 09 AB 4521",
    station: "Aurora Central Hub",
    location: "Chennai Central",
    battery: 78,
    power: 92,
    duration: 24,
    cost: 184,
    energy: 30.7,
    status: "Charging",
    connector: "CCS2",
    startTime: "03:18 PM",
  },

  {
    id: 2,
    vehicle: "Hyundai IONIQ 5",
    registration: "TN 38 CD 7822",
    station: "Green Park Station",
    location: "Anna Nagar, Chennai",
    battery: 64,
    power: 76,
    duration: 18,
    cost: 142,
    energy: 23.6,
    status: "Charging",
    connector: "CCS2",
    startTime: "03:24 PM",
  },

  {
    id: 3,
    vehicle: "Tata Nexon EV",
    registration: "TN 01 EF 9214",
    station: "Tech Valley Hub",
    location: "Taramani, Chennai",
    battery: 51,
    power: 48,
    duration: 31,
    cost: 118,
    energy: 19.7,
    status: "Charging",
    connector: "CCS2",
    startTime: "03:11 PM",
  },

  {
    id: 4,
    vehicle: "MG ZS EV",
    registration: "TN 22 GH 3308",
    station: "Airport EV Station",
    location: "Chennai Airport",
    battery: 86,
    power: 110,
    duration: 12,
    cost: 226,
    energy: 37.6,
    status: "Charging",
    connector: "DC Fast",
    startTime: "03:30 PM",
  },

  {
    id: 5,
    vehicle: "BYD Atto 3",
    registration: "TN 37 JK 6240",
    station: "Coimbatore EV Hub",
    location: "Gandhipuram, Coimbatore",
    battery: 43,
    power: 60,
    duration: 27,
    cost: 126,
    energy: 21.0,
    status: "Charging",
    connector: "CCS2",
    startTime: "03:15 PM",
  },

  {
    id: 6,
    vehicle: "Tata Tiago EV",
    registration: "TN 66 LM 5178",
    station: "Coimbatore Airport EV",
    location: "Coimbatore Airport",
    battery: 72,
    power: 42,
    duration: 21,
    cost: 91,
    energy: 15.2,
    status: "Charging",
    connector: "AC Type 2",
    startTime: "03:21 PM",
  },

  {
    id: 7,
    vehicle: "Mahindra XUV400 EV",
    registration: "TN 32 NP 4812",
    station: "Avinashi Road Charge",
    location: "Avinashi Road, Coimbatore",
    battery: 58,
    power: 55,
    duration: 16,
    cost: 102,
    energy: 17.0,
    status: "Charging",
    connector: "CCS2",
    startTime: "03:26 PM",
  },
];

function LiveCharging() {
  const [sessions, setSessions] =
    useState(INITIAL_SESSIONS);

  const [search, setSearch] =
    useState("");

  const [selectedSession, setSelectedSession] =
    useState(null);

  const [showDetails, setShowDetails] =
    useState(false);

  const [isLive, setIsLive] =
    useState(true);

  const [lastUpdated, setLastUpdated] =
    useState(new Date());

  /* =====================================================
     LIVE DATA UPDATE
  ===================================================== */

  useEffect(() => {
    if (!isLive) {
      return;
    }

    const interval = setInterval(() => {
      setSessions((current) =>
        current.map((session) => {
          if (
            session.status !==
            "Charging"
          ) {
            return session;
          }

          const batteryIncrease =
            Math.random() > 0.35
              ? Math.random() * 0.7
              : 0.2;

          const powerVariation =
            (Math.random() - 0.5) * 8;

          const newBattery = Math.min(
            100,
            session.battery +
              batteryIncrease
          );

          const newPower = Math.max(
            20,
            Math.round(
              session.power +
                powerVariation
            )
          );

          const energyAdded =
            newPower / 3600;

          const newEnergy =
            session.energy +
            energyAdded;

          const newCost =
            Math.round(
              newEnergy * 6
            );

          return {
            ...session,

            battery:
              Math.round(
                newBattery
              ),

            power:
              newPower,

            duration:
              session.duration +
              1,

            energy:
              Number(
                newEnergy.toFixed(
                  2
                )
              ),

            cost:
              newCost,
          };
        })
      );

      setLastUpdated(
        new Date()
      );
    }, 3000);

    return () =>
      clearInterval(interval);
  }, [isLive]);

  /* =====================================================
     ANALYTICS
  ===================================================== */

  const analytics = useMemo(() => {
    const active =
      sessions.filter(
        (session) =>
          session.status ===
          "Charging"
      );

    const activeSessions =
      active.length;

    const powerOutput =
      active.reduce(
        (total, session) =>
          total + session.power,
        0
      );

    const averageBattery =
      active.length
        ? active.reduce(
            (total, session) =>
              total +
              session.battery,
            0
          ) / active.length
        : 0;

    const averageDuration =
      active.length
        ? active.reduce(
            (total, session) =>
              total +
              session.duration,
            0
          ) / active.length
        : 0;

    const totalRevenue =
      active.reduce(
        (total, session) =>
          total + session.cost,
        0
      );

    return {
      activeSessions,

      powerOutput:
        powerOutput / 1000,

      averageBattery:
        Math.round(
          averageBattery
        ),

      averageDuration:
        Math.round(
          averageDuration
        ),

      totalRevenue,
    };
  }, [sessions]);

  /* =====================================================
     SEARCH
  ===================================================== */

  const filteredSessions =
    useMemo(() => {
      const query =
        search
          .toLowerCase()
          .trim();

      if (!query) {
        return sessions;
      }

      return sessions.filter(
        (session) =>
          session.vehicle
            .toLowerCase()
            .includes(query) ||
          session.registration
            .toLowerCase()
            .includes(query) ||
          session.station
            .toLowerCase()
            .includes(query) ||
          session.location
            .toLowerCase()
            .includes(query)
      );
    },
    [sessions, search]);

  /* =====================================================
     VIEW SESSION
  ===================================================== */

  const viewSession = (
    session
  ) => {
    setSelectedSession(
      session
    );

    setShowDetails(true);
  };

  /* =====================================================
     STOP SESSION
  ===================================================== */

  const stopSession = (
    id
  ) => {
    setSessions((current) =>
      current.map(
        (session) =>
          session.id === id
            ? {
                ...session,
                status:
                  "Completed",
                power: 0,
              }
            : session
      )
    );

    setShowDetails(false);
  };

  /* =====================================================
     RESUME SESSION
  ===================================================== */

  const resumeSession = (
    id
  ) => {
    setSessions((current) =>
      current.map(
        (session) =>
          session.id === id
            ? {
                ...session,
                status:
                  "Charging",
              }
            : session
      )
    );
  };

  /* =====================================================
     REFRESH
  ===================================================== */

  const refreshData = () => {
    setLastUpdated(
      new Date()
    );

    setSessions((current) =>
      current.map((session) => ({
        ...session,

        power:
          session.status ===
          "Charging"
            ? Math.max(
                20,
                Math.round(
                  session.power +
                    (Math.random() -
                      0.5) *
                      10
                )
              )
            : 0,
      }))
    );
  };

  /* =====================================================
     EXPORT CSV
  ===================================================== */

  const exportCSV = () => {
    const headers = [
      "Vehicle",
      "Registration",
      "Station",
      "Location",
      "Battery %",
      "Power kW",
      "Duration Minutes",
      "Energy kWh",
      "Cost INR",
      "Connector",
      "Status",
      "Start Time",
    ];

    const rows =
      filteredSessions.map(
        (session) => [
          session.vehicle,
          session.registration,
          session.station,
          session.location,
          session.battery,
          session.power,
          session.duration,
          session.energy,
          session.cost,
          session.connector,
          session.status,
          session.startTime,
        ]
      );

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) => {
            const stringValue =
              String(value);

            return `"${stringValue.replace(
              /"/g,
              '""'
            )}"`;
          })
          .join(",")
      )
      .join("\n");

    const blob =
      new Blob(
        [csv],
        {
          type:
            "text/csv;charset=utf-8;",
        }
      );

    const url =
      URL.createObjectURL(
        blob
      );

    const link =
      document.createElement(
        "a"
      );

    link.href = url;

    link.download =
      `aurora-live-charging-${new Date()
        .toISOString()
        .slice(0, 10)}.csv`;

    document.body.appendChild(
      link
    );

    link.click();

    document.body.removeChild(
      link
    );

    URL.revokeObjectURL(
      url
    );
  };

  /* =====================================================
     FORMAT TIME
  ===================================================== */

  const formatUpdatedTime =
    lastUpdated.toLocaleTimeString(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }
    );

  return (
    <div className="page live-charging-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="page-heading">
        <div>
          <span className="eyebrow">
            REAL-TIME
          </span>

          <h1>
            Live Charging
          </h1>

          <p>
            Monitor active charging
            sessions across your
            network.
          </p>
        </div>

        <div className="live-header-actions">

          <div
            className={`live-update-badge ${
              isLive
                ? "active"
                : "paused"
            }`}
          >
            <span></span>

            {isLive
              ? "Live updates"
              : "Updates paused"}
          </div>

          <button
            type="button"
            className="glass-button"
            onClick={() =>
              setIsLive(
                !isLive
              )
            }
          >
            {isLive ? (
              <Pause
                size={15}
              />
            ) : (
              <Play
                size={15}
              />
            )}

            {isLive
              ? "Pause"
              : "Resume"}
          </button>
        </div>
      </div>

      {/* =================================================
          STAT CARDS
      ================================================= */}

      <div className="live-stats">

        <div className="live-stat-card cyan">
          <div className="live-stat-top">
            <div className="live-stat-icon">
              <Activity
                size={21}
              />
            </div>

            <span className="live-stat-change">
              +12.6%
            </span>
          </div>

          <strong>
            {analytics.activeSessions}
          </strong>

          <b>
            Active Sessions
          </b>

          <small>
            Currently charging
          </small>
        </div>

        <div className="live-stat-card purple">
          <div className="live-stat-top">
            <div className="live-stat-icon">
              <Zap
                size={21}
              />
            </div>

            <span className="live-stat-change">
              +8.4%
            </span>
          </div>

          <strong>
            {analytics.powerOutput.toFixed(
              2
            )}{" "}
            MW
          </strong>

          <b>
            Power Output
          </b>

          <small>
            Current network load
          </small>
        </div>

        <div className="live-stat-card green">
          <div className="live-stat-top">
            <div className="live-stat-icon">
              <Car
                size={21}
              />
            </div>

            <span className="live-stat-change">
              +3.2%
            </span>
          </div>

          <strong>
            {analytics.averageBattery}%
          </strong>

          <b>
            Average Battery
          </b>

          <small>
            Across active vehicles
          </small>
        </div>

        <div className="live-stat-card orange">
          <div className="live-stat-top">
            <div className="live-stat-icon">
              <Clock3
                size={21}
              />
            </div>

            <span className="live-stat-change">
              -4.8%
            </span>
          </div>

          <strong>
            {analytics.averageDuration}{" "}
            min
          </strong>

          <b>
            Avg. Duration
          </b>

          <small>
            Charging session
          </small>
        </div>
      </div>

      {/* =================================================
          LIVE DATA PANEL
      ================================================= */}

      <GlassCard className="live-charging-container">

        <div className="live-card-header">

          <div>
            <h2>
              Active Charging
              Sessions
            </h2>

            <p>
              Live vehicle charging
              status
            </p>
          </div>

          <div className="live-header-right">

            <div className="live-last-updated">
              <span></span>

              Updated{" "}
              {formatUpdatedTime}
            </div>

            <button
              type="button"
              className="export-button"
              onClick={
                exportCSV
              }
            >
              <Download
                size={15}
              />

              Export
            </button>
          </div>
        </div>

        {/* =================================================
            TOOLBAR
        ================================================= */}

        <div className="live-toolbar">

          <div className="live-search">
            <Search
              size={17}
            />

            <input
              type="text"
              placeholder="Search vehicle, station or location..."
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
            />
          </div>

          <button
            type="button"
            className="live-refresh-button"
            onClick={
              refreshData
            }
          >
            <RefreshCw
              size={15}
            />

            Refresh
          </button>
        </div>

        {/* =================================================
            TABLE
        ================================================= */}

        <div className="live-table-wrapper">

          <table className="live-table">

            <thead>
              <tr>

                <th>
                  VEHICLE
                </th>

                <th>
                  STATION
                </th>

                <th>
                  BATTERY
                </th>

                <th>
                  POWER
                </th>

                <th>
                  DURATION
                </th>

                <th>
                  COST
                </th>

                <th>
                  STATUS
                </th>

                <th></th>

              </tr>
            </thead>

            <tbody>

              {filteredSessions.map(
                (session) => (
                  <tr
                    key={
                      session.id
                    }
                  >

                    {/* VEHICLE */}

                    <td>

                      <div className="live-vehicle">

                        <div className="live-vehicle-icon">
                          <Car
                            size={17}
                          />
                        </div>

                        <div>
                          <strong>
                            {
                              session.vehicle
                            }
                          </strong>

                          <span>
                            {
                              session.registration
                            }
                          </span>
                        </div>

                      </div>

                    </td>

                    {/* STATION */}

                    <td>

                      <div className="live-station">

                        <MapPin
                          size={15}
                        />

                        <div>
                          <strong>
                            {
                              session.station
                            }
                          </strong>

                          <span>
                            {
                              session.location
                            }
                          </span>
                        </div>

                      </div>

                    </td>

                    {/* BATTERY */}

                    <td>

                      <div className="battery-cell">

                        <div className="battery-progress">

                          <div
                            style={{
                              width: `${session.battery}%`,
                            }}
                          />

                        </div>

                        <strong>
                          {
                            session.battery
                          }%
                        </strong>

                      </div>

                    </td>

                    {/* POWER */}

                    <td>

                      <strong className="power-value">
                        {
                          session.power
                        }{" "}
                        kW
                      </strong>

                    </td>

                    {/* DURATION */}

                    <td>

                      <div className="duration-cell">

                        <Clock3
                          size={13}
                        />

                        {
                          session.duration
                        }{" "}
                        min

                      </div>

                    </td>

                    {/* COST */}

                    <td>

                      <strong className="cost-value">
                        ₹
                        {
                          session.cost
                        }
                      </strong>

                    </td>

                    {/* STATUS */}

                    <td>

                      <span
                        className={`live-status ${session.status
                          .toLowerCase()
                          .replace(
                            " ",
                            "-"
                          )}`}
                      >

                        <span></span>

                        {
                          session.status
                        }

                      </span>

                    </td>

                    {/* ACTIONS */}

                    <td>

                      <div className="live-actions">

                        <button
                          type="button"
                          title="View session"
                          onClick={() =>
                            viewSession(
                              session
                            )
                          }
                        >
                          <MoreHorizontal
                            size={16}
                          />
                        </button>

                      </div>

                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

          {filteredSessions.length ===
            0 && (
            <div className="live-empty">

              <BatteryCharging
                size={32}
              />

              <strong>
                No charging
                sessions found
              </strong>

              <span>
                Try another vehicle
                or station name.
              </span>

            </div>
          )}

        </div>

        {/* =================================================
            FOOTER
        ================================================= */}

        <div className="live-footer">

          <span>
            Showing{" "}
            <strong>
              {
                filteredSessions.length
              }
            </strong>{" "}
            of{" "}
            <strong>
              {sessions.length}
            </strong>{" "}
            charging sessions
          </span>

          <span>
            Live network telemetry
          </span>

        </div>

      </GlassCard>

      {/* =================================================
          SESSION DETAILS MODAL
      ================================================= */}

      {showDetails &&
        selectedSession && (
          <div
            className="live-modal-backdrop"
            onClick={() =>
              setShowDetails(
                false
              )
            }
          >

            <div
              className="live-details-modal"
              onClick={(event) =>
                event.stopPropagation()
              }
            >

              <div className="live-modal-header">

                <div>

                  <span className="eyebrow">
                    LIVE SESSION
                  </span>

                  <h2>
                    {
                      selectedSession.vehicle
                    }
                  </h2>

                  <p>
                    {
                      selectedSession.registration
                    }
                  </p>

                </div>

                <button
                  type="button"
                  onClick={() =>
                    setShowDetails(
                      false
                    )
                  }
                >
                  <X
                    size={18}
                  />
                </button>

              </div>

              <div className="live-detail-status">

                <span
                  className={`live-status ${selectedSession.status
                    .toLowerCase()
                    .replace(
                      " ",
                      "-"
                    )}`}
                >
                  <span></span>

                  {
                    selectedSession.status
                  }
                </span>

                <span className="connector-badge">
                  {
                    selectedSession.connector
                  }
                </span>

              </div>

              <div className="live-detail-grid">

                <div>
                  <span>
                    STATION
                  </span>

                  <strong>
                    {
                      selectedSession.station
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    LOCATION
                  </span>

                  <strong>
                    {
                      selectedSession.location
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    BATTERY
                  </span>

                  <strong>
                    {
                      selectedSession.battery
                    }%
                  </strong>
                </div>

                <div>
                  <span>
                    POWER
                  </span>

                  <strong>
                    {
                      selectedSession.power
                    }{" "}
                    kW
                  </strong>
                </div>

                <div>
                  <span>
                    DURATION
                  </span>

                  <strong>
                    {
                      selectedSession.duration
                    }{" "}
                    minutes
                  </strong>
                </div>

                <div>
                  <span>
                    ENERGY
                  </span>

                  <strong>
                    {
                      selectedSession.energy
                    }{" "}
                    kWh
                  </strong>
                </div>

                <div>
                  <span>
                    CURRENT COST
                  </span>

                  <strong>
                    ₹
                    {
                      selectedSession.cost
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    START TIME
                  </span>

                  <strong>
                    {
                      selectedSession.startTime
                    }
                  </strong>
                </div>

              </div>

              <div className="live-detail-battery">

                <div className="live-detail-battery-header">

                  <span>
                    BATTERY LEVEL
                  </span>

                  <strong>
                    {
                      selectedSession.battery
                    }%
                  </strong>

                </div>

                <div className="large-battery-bar">

                  <div
                    style={{
                      width: `${selectedSession.battery}%`,
                    }}
                  />

                </div>

              </div>

              <div className="live-modal-actions">

                {selectedSession.status ===
                  "Charging" ? (
                  <button
                    type="button"
                    className="stop-charging-button"
                    onClick={() =>
                      stopSession(
                        selectedSession.id
                      )
                    }
                  >
                    <Pause
                      size={15}
                    />

                    Stop Charging
                  </button>
                ) : (
                  <button
                    type="button"
                    className="primary-button"
                    onClick={() =>
                      resumeSession(
                        selectedSession.id
                      )
                    }
                  >
                    <Play
                      size={15}
                    />

                    Resume Charging
                  </button>
                )}

                <button
                  type="button"
                  className="glass-button"
                  onClick={() =>
                    setShowDetails(
                      false
                    )
                  }
                >
                  Close
                </button>

              </div>

            </div>

          </div>
        )}

    </div>
  );
}

export default LiveCharging;