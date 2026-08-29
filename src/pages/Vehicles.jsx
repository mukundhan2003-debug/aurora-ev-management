import React, { useMemo, useState } from "react";

import {
  Car,
  Plus,
  Search,
  RefreshCw,
  Download,
  MoreHorizontal,
  X,
  BatteryCharging,
  MapPin,
  Gauge,
  Zap,
  Clock3,
  Route,
  Trash2,
  Edit3,
  CheckCircle2,
  CircleParking,
  Navigation,
  IndianRupee,
} from "lucide-react";

import GlassCard from "../components/GlassCard";

const INITIAL_VEHICLES = [
  {
    id: 1,
    model: "Tesla Model 3",
    registration: "TN 09 AB 4521",
    battery: 82,
    range: 348,
    status: "Charging",
    location: "Aurora Central Hub",
    city: "Chennai",
    power: 92,
    chargingTime: 24,
    lastActivity: "2 min ago",
    totalEnergy: 184.6,
    estimatedCost: 184,
    color: "cyan",
  },

  {
    id: 2,
    model: "Hyundai IONIQ 5",
    registration: "TN 38 CD 7822",
    battery: 64,
    range: 276,
    status: "Driving",
    location: "Anna Nagar",
    city: "Chennai",
    power: 0,
    chargingTime: 18,
    lastActivity: "5 min ago",
    totalEnergy: 142.4,
    estimatedCost: 142,
    color: "purple",
  },

  {
    id: 3,
    model: "Tata Nexon EV",
    registration: "TN 01 EF 9214",
    battery: 51,
    range: 214,
    status: "Parked",
    location: "Taramani",
    city: "Chennai",
    power: 0,
    chargingTime: 31,
    lastActivity: "11 min ago",
    totalEnergy: 118.2,
    estimatedCost: 118,
    color: "purple",
  },

  {
    id: 4,
    model: "MG ZS EV",
    registration: "TN 22 GH 3308",
    battery: 91,
    range: 381,
    status: "Available",
    location: "Chennai Airport",
    city: "Chennai",
    power: 0,
    chargingTime: 12,
    lastActivity: "8 min ago",
    totalEnergy: 226.8,
    estimatedCost: 226,
    color: "green",
  },

  {
    id: 5,
    model: "BYD Atto 3",
    registration: "TN 37 JK 6240",
    battery: 76,
    range: 312,
    status: "Charging",
    location: "Coimbatore EV Hub",
    city: "Coimbatore",
    power: 74,
    chargingTime: 19,
    lastActivity: "3 min ago",
    totalEnergy: 164.3,
    estimatedCost: 164,
    color: "cyan",
  },

  {
    id: 6,
    model: "Tata Tiago EV",
    registration: "TN 66 LM 5178",
    battery: 58,
    range: 198,
    status: "Available",
    location: "Coimbatore Airport",
    city: "Coimbatore",
    power: 0,
    chargingTime: 21,
    lastActivity: "14 min ago",
    totalEnergy: 91.7,
    estimatedCost: 91,
    color: "green",
  },

  {
    id: 7,
    model: "Mahindra XUV400 EV",
    registration: "TN 32 NP 4812",
    battery: 43,
    range: 173,
    status: "Driving",
    location: "Avinashi Road",
    city: "Coimbatore",
    power: 0,
    chargingTime: 16,
    lastActivity: "6 min ago",
    totalEnergy: 102.5,
    estimatedCost: 102,
    color: "orange",
  },

  {
    id: 8,
    model: "Kia EV6",
    registration: "TN 10 QR 6741",
    battery: 69,
    range: 331,
    status: "Charging",
    location: "OMR Fast Charge",
    city: "Chennai",
    power: 110,
    chargingTime: 34,
    lastActivity: "1 min ago",
    totalEnergy: 248.9,
    estimatedCost: 248,
    color: "purple",
  },

  {
    id: 9,
    model: "Volvo XC40 Recharge",
    registration: "TN 12 ST 9124",
    battery: 88,
    range: 365,
    status: "Available",
    location: "RS Puram",
    city: "Coimbatore",
    power: 0,
    chargingTime: 26,
    lastActivity: "17 min ago",
    totalEnergy: 196.2,
    estimatedCost: 196,
    color: "green",
  },

  {
    id: 10,
    model: "Citroen eC3",
    registration: "TN 45 UV 2019",
    battery: 37,
    range: 141,
    status: "Parked",
    location: "Velachery",
    city: "Chennai",
    power: 0,
    chargingTime: 22,
    lastActivity: "22 min ago",
    totalEnergy: 87.4,
    estimatedCost: 87,
    color: "orange",
  },
];

function Vehicles() {
  const [vehicles, setVehicles] =
    useState(INITIAL_VEHICLES);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [cityFilter, setCityFilter] =
    useState("All");

  const [showAddModal, setShowAddModal] =
    useState(false);

  const [selectedVehicle, setSelectedVehicle] =
    useState(null);

  const [showDetails, setShowDetails] =
    useState(false);

  const [lastUpdated, setLastUpdated] =
    useState(new Date());

  const [form, setForm] = useState({
    model: "",
    registration: "",
    city: "Chennai",
    location: "",
    battery: 80,
    range: 300,
    status: "Available",
  });

  /* =====================================================
     FILTER VEHICLES
  ===================================================== */

  const filteredVehicles = useMemo(() => {
    const query = search
      .toLowerCase()
      .trim();

    return vehicles.filter((vehicle) => {
      const matchesSearch =
        !query ||
        vehicle.model
          .toLowerCase()
          .includes(query) ||
        vehicle.registration
          .toLowerCase()
          .includes(query) ||
        vehicle.location
          .toLowerCase()
          .includes(query) ||
        vehicle.city
          .toLowerCase()
          .includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        vehicle.status === statusFilter;

      const matchesCity =
        cityFilter === "All" ||
        vehicle.city === cityFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCity
      );
    });
  }, [
    vehicles,
    search,
    statusFilter,
    cityFilter,
  ]);

  /* =====================================================
     FLEET ANALYTICS
  ===================================================== */

  const analytics = useMemo(() => {
    const total =
      vehicles.length;

    const charging =
      vehicles.filter(
        (vehicle) =>
          vehicle.status ===
          "Charging"
      ).length;

    const active =
      vehicles.filter(
        (vehicle) =>
          vehicle.status !==
          "Parked"
      ).length;

    const averageBattery =
      total > 0
        ? vehicles.reduce(
            (sum, vehicle) =>
              sum +
              vehicle.battery,
            0
          ) / total
        : 0;

    const available =
      vehicles.filter(
        (vehicle) =>
          vehicle.status ===
          "Available"
      ).length;

    const driving =
      vehicles.filter(
        (vehicle) =>
          vehicle.status ===
          "Driving"
      ).length;

    const parked =
      vehicles.filter(
        (vehicle) =>
          vehicle.status ===
          "Parked"
      ).length;

    const totalChargingPower =
      vehicles.reduce(
        (sum, vehicle) =>
          sum +
          (vehicle.power || 0),
        0
      );

    return {
      total,
      charging,
      active,
      averageBattery,
      available,
      driving,
      parked,
      totalChargingPower,
    };
  }, [vehicles]);

  /* =====================================================
     ADD VEHICLE
  ===================================================== */

  const addVehicle = (event) => {
    event.preventDefault();

    if (
      !form.model.trim() ||
      !form.registration.trim() ||
      !form.location.trim()
    ) {
      return;
    }

    const newVehicle = {
      id:
        Date.now(),

      model:
        form.model.trim(),

      registration:
        form.registration
          .trim()
          .toUpperCase(),

      battery:
        Number(form.battery),

      range:
        Number(form.range),

      status:
        form.status,

      location:
        form.location.trim(),

      city:
        form.city,

      power:
        form.status ===
        "Charging"
          ? 60
          : 0,

      chargingTime:
        0,

      lastActivity:
        "Just now",

      totalEnergy:
        0,

      estimatedCost:
        0,

      color:
        form.status ===
        "Charging"
          ? "cyan"
          : form.status ===
            "Available"
          ? "green"
          : "purple",
    };

    setVehicles((current) => [
      newVehicle,
      ...current,
    ]);

    setForm({
      model: "",
      registration: "",
      city: "Chennai",
      location: "",
      battery: 80,
      range: 300,
      status: "Available",
    });

    setShowAddModal(false);

    setLastUpdated(
      new Date()
    );
  };

  /* =====================================================
     DELETE VEHICLE
  ===================================================== */

  const deleteVehicle = (id) => {
    const confirmed =
      window.confirm(
        "Remove this vehicle from the Aurora fleet?"
      );

    if (!confirmed) {
      return;
    }

    setVehicles((current) =>
      current.filter(
        (vehicle) =>
          vehicle.id !== id
      )
    );

    setShowDetails(false);

    setLastUpdated(
      new Date()
    );
  };

  /* =====================================================
     REFRESH TELEMETRY
  ===================================================== */

  const refreshFleet = () => {
    setVehicles((current) =>
      current.map((vehicle) => {
        let battery =
          vehicle.battery;

        let range =
          vehicle.range;

        if (
          vehicle.status ===
          "Charging"
        ) {
          battery =
            Math.min(
              100,
              battery +
                Math.floor(
                  Math.random() *
                    4
                )
            );

          range =
            Math.min(
              500,
              range + 5
            );
        }

        if (
          vehicle.status ===
          "Driving"
        ) {
          battery =
            Math.max(
              10,
              battery -
                Math.floor(
                  Math.random() *
                    3
                )
            );

          range =
            Math.max(
              50,
              range - 6
            );
        }

        return {
          ...vehicle,
          battery,
          range,
          lastActivity:
            "Just now",
        };
      })
    );

    setLastUpdated(
      new Date()
    );
  };

  /* =====================================================
     EXPORT CSV
  ===================================================== */

  const exportVehicles = () => {
    const headers = [
      "Vehicle",
      "Registration",
      "Status",
      "Battery %",
      "Range KM",
      "Station / Location",
      "City",
      "Charging Power KW",
      "Charging Duration Minutes",
      "Last Activity",
      "Total Energy KWh",
      "Estimated Cost INR",
    ];

    const rows =
      filteredVehicles.map(
        (vehicle) => [
          vehicle.model,
          vehicle.registration,
          vehicle.status,
          vehicle.battery,
          vehicle.range,
          vehicle.location,
          vehicle.city,
          vehicle.power,
          vehicle.chargingTime,
          vehicle.lastActivity,
          vehicle.totalEnergy,
          vehicle.estimatedCost,
        ]
      );

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(
                value
              ).replace(
                /"/g,
                '""'
              )}"`
          )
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
      `aurora-vehicles-${new Date()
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
     VIEW VEHICLE
  ===================================================== */

  const openVehicle =
    (vehicle) => {
      setSelectedVehicle(
        vehicle
      );

      setShowDetails(
        true
      );
    };

  const updatedTime =
    lastUpdated.toLocaleTimeString(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }
    );

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <div className="page vehicles-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="page-heading">

        <div>
          <span className="eyebrow">
            FLEET
          </span>

          <h1>
            Vehicles
          </h1>

          <p>
            Manage your connected EV
            fleet and vehicle health.
          </p>
        </div>

        <div className="vehicles-header-actions">

          <button
            type="button"
            className="vehicle-export-button"
            onClick={
              exportVehicles
            }
          >
            <Download
              size={15}
            />

            Export
          </button>

          <button
            type="button"
            className="vehicle-add-button"
            onClick={() =>
              setShowAddModal(
                true
              )
            }
          >
            <Plus
              size={17}
            />

            Add Vehicle
          </button>

        </div>

      </div>

      {/* =================================================
          STATISTICS
      ================================================= */}

      <div className="vehicle-stats">

        <div className="vehicle-stat-card cyan">

          <div className="vehicle-stat-top">

            <div className="vehicle-stat-icon">
              <Car
                size={21}
              />
            </div>

            <span>
              +4.9%
            </span>

          </div>

          <strong>
            {analytics.total.toLocaleString(
              "en-IN"
            )}
          </strong>

          <b>
            Total Vehicles
          </b>

          <small>
            Registered EVs
          </small>

        </div>

        <div className="vehicle-stat-card purple">

          <div className="vehicle-stat-top">

            <div className="vehicle-stat-icon">
              <BatteryCharging
                size={21}
              />
            </div>

            <span>
              +12.6%
            </span>

          </div>

          <strong>
            {analytics.charging}
          </strong>

          <b>
            Charging
          </b>

          <small>
            Currently connected
          </small>

        </div>

        <div className="vehicle-stat-card green">

          <div className="vehicle-stat-top">

            <div className="vehicle-stat-icon">
              <Gauge
                size={21}
              />
            </div>

            <span>
              +2.8%
            </span>

          </div>

          <strong>
            {Math.round(
              analytics.averageBattery
            )}
            %
          </strong>

          <b>
            Average Battery
          </b>

          <small>
            Fleet average
          </small>

        </div>

        <div className="vehicle-stat-card orange">

          <div className="vehicle-stat-top">

            <div className="vehicle-stat-icon">
              <Zap
                size={21}
              />
            </div>

            <span>
              +1.4%
            </span>

          </div>

          <strong>
            {Math.round(
              (analytics.active /
                analytics.total) *
                100
            )}
            %
          </strong>

          <b>
            Active Fleet
          </b>

          <small>
            Operational vehicles
          </small>

        </div>

      </div>

      {/* =================================================
          VEHICLE CONTAINER
      ================================================= */}

      <GlassCard className="vehicles-container">

        <div className="vehicles-card-header">

          <div>
            <h2>
              Connected Vehicles
            </h2>

            <p>
              Live fleet status
            </p>
          </div>

          <div className="fleet-live">

            <span></span>

            LIVE FLEET

          </div>

        </div>

        {/* =================================================
            TOOLBAR
        ================================================= */}

        <div className="vehicles-toolbar">

          <div className="vehicle-search">

            <Search
              size={16}
            />

            <input
              type="text"
              placeholder="Search vehicles, registration or location..."
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
            />

          </div>

          <div className="vehicle-filters">

            {[
              "All",
              "Charging",
              "Driving",
              "Parked",
              "Available",
            ].map(
              (status) => (
                <button
                  type="button"
                  key={status}
                  className={
                    statusFilter ===
                    status
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setStatusFilter(
                      status
                    )
                  }
                >
                  {status}
                </button>
              )
            )}

          </div>

          <select
            className="vehicle-city-filter"
            value={cityFilter}
            onChange={(event) =>
              setCityFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Cities
            </option>

            <option value="Chennai">
              Chennai
            </option>

            <option value="Coimbatore">
              Coimbatore
            </option>
          </select>

          <button
            type="button"
            className="vehicle-refresh"
            onClick={
              refreshFleet
            }
          >
            <RefreshCw
              size={14}
            />

            Refresh
          </button>

        </div>

        {/* =================================================
            VEHICLE GRID
        ================================================= */}

        <div className="vehicles-grid">

          {filteredVehicles.map(
            (vehicle) => (
              <div
                className="vehicle-card"
                key={
                  vehicle.id
                }
              >

                {/* CARD TOP */}

                <div className="vehicle-card-top">

                  <div
                    className={`vehicle-main-icon ${vehicle.color}`}
                  >
                    <Car
                      size={22}
                    />
                  </div>

                  <button
                    type="button"
                    className="vehicle-more"
                    onClick={() =>
                      openVehicle(
                        vehicle
                      )
                    }
                  >
                    <MoreHorizontal
                      size={17}
                    />
                  </button>

                </div>

                {/* NAME */}

                <h3>
                  {
                    vehicle.model
                  }
                </h3>

                <span className="vehicle-registration">
                  {
                    vehicle.registration
                  }
                </span>

                {/* STATUS */}

                <div className="vehicle-status">

                  <span
                    className={`status-dot ${vehicle.status.toLowerCase()}`}
                  ></span>

                  {
                    vehicle.status
                  }

                </div>

                {/* BATTERY */}

                <div className="vehicle-battery-header">

                  <span>
                    Battery
                  </span>

                  <strong>
                    {
                      vehicle.battery
                    }
                    %
                  </strong>

                </div>

                <div className="vehicle-battery-bar">

                  <div
                    style={{
                      width: `${vehicle.battery}%`,
                    }}
                  ></div>

                </div>

                {/* DETAILS */}

                <div className="vehicle-details-row">

                  <div>

                    <span>
                      Range
                    </span>

                    <strong>
                      {
                        vehicle.range
                      }{" "}
                      km
                    </strong>

                  </div>

                  <div>

                    <span>
                      Location
                    </span>

                    <strong>
                      <MapPin
                        size={11}
                      />

                      {
                        vehicle.location
                      }
                    </strong>

                  </div>

                </div>

                {/* FOOTER */}

                <div className="vehicle-card-footer">

                  <span>
                    <Clock3
                      size={11}
                    />

                    {
                      vehicle.lastActivity
                    }
                  </span>

                  {vehicle.status ===
                    "Charging" && (
                    <span className="vehicle-power">
                      <Zap
                        size={11}
                      />

                      {
                        vehicle.power
                      }{" "}
                      kW
                    </span>
                  )}

                </div>

              </div>
            )
          )}

        </div>

        {filteredVehicles.length ===
          0 && (
          <div className="vehicle-empty">

            <Car
              size={35}
            />

            <strong>
              No vehicles found
            </strong>

            <span>
              Try another search or
              filter.
            </span>

          </div>
        )}

        {/* =================================================
            FOOTER
        ================================================= */}

        <div className="vehicles-footer">

          <span>
            Showing{" "}
            <strong>
              {
                filteredVehicles.length
              }
            </strong>{" "}
            of{" "}
            <strong>
              {vehicles.length}
            </strong>{" "}
            vehicles
          </span>

          <span>
            Charging load:{" "}
            <strong>
              {
                analytics.totalChargingPower
              }{" "}
              kW
            </strong>
          </span>

          <span>
            Updated{" "}
            <strong>
              {updatedTime}
            </strong>
          </span>

        </div>

      </GlassCard>

      {/* =================================================
          ADD VEHICLE MODAL
      ================================================= */}

      {showAddModal && (
        <div
          className="vehicle-modal-backdrop"
          onClick={() =>
            setShowAddModal(
              false
            )
          }
        >

          <form
            className="vehicle-modal"
            onSubmit={
              addVehicle
            }
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="vehicle-modal-header">

              <div>

                <span className="eyebrow">
                  FLEET MANAGEMENT
                </span>

                <h2>
                  Add Vehicle
                </h2>

                <p>
                  Register a new EV in
                  the Aurora network.
                </p>

              </div>

              <button
                type="button"
                onClick={() =>
                  setShowAddModal(
                    false
                  )
                }
              >
                <X
                  size={18}
                />
              </button>

            </div>

            <div className="vehicle-form-grid">

              <label>
                <span>
                  VEHICLE MODEL
                </span>

                <input
                  value={
                    form.model
                  }
                  onChange={(event) =>
                    setForm({
                      ...form,
                      model:
                        event.target
                          .value,
                    })
                  }
                  placeholder="e.g. Tata Nexon EV"
                />
              </label>

              <label>
                <span>
                  REGISTRATION
                </span>

                <input
                  value={
                    form.registration
                  }
                  onChange={(event) =>
                    setForm({
                      ...form,
                      registration:
                        event.target
                          .value,
                    })
                  }
                  placeholder="TN 01 AB 1234"
                />
              </label>

              <label>
                <span>
                  CITY
                </span>

                <select
                  value={
                    form.city
                  }
                  onChange={(event) =>
                    setForm({
                      ...form,
                      city:
                        event.target
                          .value,
                    })
                  }
                >
                  <option>
                    Chennai
                  </option>

                  <option>
                    Coimbatore
                  </option>
                </select>
              </label>

              <label>
                <span>
                  LOCATION
                </span>

                <input
                  value={
                    form.location
                  }
                  onChange={(event) =>
                    setForm({
                      ...form,
                      location:
                        event.target
                          .value,
                    })
                  }
                  placeholder="e.g. OMR Fast Charge"
                />
              </label>

              <label>
                <span>
                  BATTERY %
                </span>

                <input
                  type="number"
                  min="0"
                  max="100"
                  value={
                    form.battery
                  }
                  onChange={(event) =>
                    setForm({
                      ...form,
                      battery:
                        event.target
                          .value,
                    })
                  }
                />
              </label>

              <label>
                <span>
                  RANGE KM
                </span>

                <input
                  type="number"
                  min="1"
                  value={
                    form.range
                  }
                  onChange={(event) =>
                    setForm({
                      ...form,
                      range:
                        event.target
                          .value,
                    })
                  }
                />
              </label>

              <label>
                <span>
                  STATUS
                </span>

                <select
                  value={
                    form.status
                  }
                  onChange={(event) =>
                    setForm({
                      ...form,
                      status:
                        event.target
                          .value,
                    })
                  }
                >
                  <option>
                    Available
                  </option>

                  <option>
                    Charging
                  </option>

                  <option>
                    Driving
                  </option>

                  <option>
                    Parked
                  </option>
                </select>
              </label>

            </div>

            <div className="vehicle-form-preview">

              <div>
                <Car
                  size={18}
                />
              </div>

              <span>
                New vehicle will be
                added to the live
                Aurora fleet.
              </span>

            </div>

            <div className="vehicle-modal-actions">

              <button
                type="button"
                className="vehicle-cancel"
                onClick={() =>
                  setShowAddModal(
                    false
                  )
                }
              >
                Cancel
              </button>

              <button
                type="submit"
                className="vehicle-submit"
              >
                <Plus
                  size={15}
                />

                Add Vehicle
              </button>

            </div>

          </form>

        </div>
      )}

      {/* =================================================
          VEHICLE DETAILS MODAL
      ================================================= */}

      {showDetails &&
        selectedVehicle && (
          <div
            className="vehicle-modal-backdrop"
            onClick={() =>
              setShowDetails(
                false
              )
            }
          >

            <div
              className="vehicle-details-modal"
              onClick={(event) =>
                event.stopPropagation()
              }
            >

              <div className="vehicle-modal-header">

                <div>

                  <span className="eyebrow">
                    VEHICLE DETAILS
                  </span>

                  <h2>
                    {
                      selectedVehicle.model
                    }
                  </h2>

                  <p>
                    {
                      selectedVehicle.registration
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

              <div className="vehicle-detail-hero">

                <div className="vehicle-detail-icon">
                  <Car
                    size={30}
                  />
                </div>

                <div>

                  <span>
                    CURRENT BATTERY
                  </span>

                  <strong>
                    {
                      selectedVehicle.battery
                    }
                    %
                  </strong>

                </div>

                <span
                  className={`vehicle-detail-status ${selectedVehicle.status.toLowerCase()}`}
                >
                  {selectedVehicle.status}
                </span>

              </div>

              <div className="vehicle-detail-grid">

                <div>
                  <span>
                    RANGE
                  </span>

                  <strong>
                    {
                      selectedVehicle.range
                    }{" "}
                    km
                  </strong>
                </div>

                <div>
                  <span>
                    LOCATION
                  </span>

                  <strong>
                    {
                      selectedVehicle.location
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    CITY
                  </span>

                  <strong>
                    {
                      selectedVehicle.city
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    CHARGING POWER
                  </span>

                  <strong>
                    {
                      selectedVehicle.power
                    }{" "}
                    kW
                  </strong>
                </div>

                <div>
                  <span>
                    CHARGING TIME
                  </span>

                  <strong>
                    {
                      selectedVehicle.chargingTime
                    }{" "}
                    min
                  </strong>
                </div>

                <div>
                  <span>
                    TOTAL ENERGY
                  </span>

                  <strong>
                    {
                      selectedVehicle.totalEnergy.toFixed(
                        1
                      )
                    }{" "}
                    kWh
                  </strong>
                </div>

                <div>
                  <span>
                    ESTIMATED COST
                  </span>

                  <strong>
                    ₹
                    {
                      selectedVehicle.estimatedCost
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    LAST ACTIVITY
                  </span>

                  <strong>
                    {
                      selectedVehicle.lastActivity
                    }
                  </strong>
                </div>

              </div>

              <div className="vehicle-detail-location">

                <Navigation
                  size={17}
                />

                <div>

                  <span>
                    LIVE LOCATION
                  </span>

                  <strong>
                    {
                      selectedVehicle.location
                    }
                    ,{" "}
                    {
                      selectedVehicle.city
                    }
                  </strong>

                </div>

              </div>

              <div className="vehicle-modal-actions">

                <button
                  type="button"
                  className="vehicle-delete"
                  onClick={() =>
                    deleteVehicle(
                      selectedVehicle.id
                    )
                  }
                >
                  <Trash2
                    size={15}
                  />

                  Remove Vehicle
                </button>

                <button
                  type="button"
                  className="vehicle-cancel"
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

export default Vehicles;