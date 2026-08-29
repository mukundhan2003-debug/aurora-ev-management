import React, {
  useMemo,
  useRef,
  useState,
} from "react";

import {
  Zap,
  MapPin,
  Search,
  SlidersHorizontal,
  Navigation,
  BatteryCharging,
  MoreHorizontal,
  CircleCheck,
  Star,
  RefreshCw,
  LocateFixed,
  Shuffle,
  X,
} from "lucide-react";

import GlassCard from "../components/GlassCard";
import GoogleMap from "../components/GoogleMap";

const STATIONS = [
  {
    id: 1,

    name: "Chennai EV Hub",

    city: "Chennai",

    area: "Chennai Central",

    lat: 13.0827,

    lng: 80.2707,

    status: "Available",

    available: 8,

    total: 12,

    power: 180,
  },

  {
    id: 2,

    name: "Anna Nagar EV Point",

    city: "Chennai",

    area: "Anna Nagar",

    lat: 13.0878,

    lng: 80.2089,

    status: "Charging",

    available: 6,

    total: 10,

    power: 150,
  },

  {
    id: 3,

    name: "Coimbatore EV Hub",

    city: "Coimbatore",

    area: "Gandhipuram",

    lat: 11.0168,

    lng: 76.9558,

    status: "Available",

    available: 7,

    total: 10,

    power: 180,
  },

  {
    id: 4,

    name: "Coimbatore Airport EV",

    city: "Coimbatore",

    area: "Coimbatore Airport",

    lat: 11.0306,

    lng: 77.0437,

    status: "Charging",

    available: 5,

    total: 8,

    power: 120,
  },

  {
    id: 5,

    name: "Cuddalore EV Point",

    city: "Cuddalore",

    area: "Cuddalore",

    lat: 11.748,

    lng: 79.7714,

    status: "Available",

    available: 4,

    total: 8,

    power: 100,
  },

  {
    id: 6,

    name: "Vadalur EV Station",

    city: "Vadalur",

    area: "Vadalur",

    lat: 11.5503,

    lng: 79.5509,

    status: "Maintenance",

    available: 0,

    total: 6,

    power: 60,
  },
];

function ChargingStations() {
  const mapRef =
    useRef(null);

  const [showMap, setShowMap] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [selectedStation, setSelectedStation] =
    useState(null);

  const [focusLocation, setFocusLocation] =
    useState(null);

  const [realPlaces, setRealPlaces] =
    useState([]);

  /* =====================================================
     STATIC DASHBOARD ANALYTICS
  ===================================================== */

  const staticAnalytics =
    useMemo(() => {
      return {
        total:
          STATIONS.length,

        available:
          STATIONS.filter(
            (station) =>
              station.status ===
              "Available"
          ).length,

        charging:
          STATIONS.filter(
            (station) =>
              station.status ===
              "Charging"
          ).length,

        maintenance:
          STATIONS.filter(
            (station) =>
              station.status ===
              "Maintenance"
          ).length,
      };
    }, []);

  /* =====================================================
     FILTER STATIONS
  ===================================================== */

  const filteredStations =
    useMemo(() => {
      if (!search.trim()) {
        return STATIONS;
      }

      const query =
        search.toLowerCase();

      return STATIONS.filter(
        (station) =>
          station.name
            .toLowerCase()
            .includes(query) ||
          station.city
            .toLowerCase()
            .includes(query) ||
          station.area
            .toLowerCase()
            .includes(query)
      );
    }, [search]);

  /* =====================================================
     OPEN MAP
  ===================================================== */

  const openMap = () => {
    setShowMap(true);
  };

  /* =====================================================
     CLOSE MAP
  ===================================================== */

  const closeMap = () => {
    setShowMap(false);

    setSelectedStation(null);

    setFocusLocation(null);
  };

  /* =====================================================
     VIEW STATION
  ===================================================== */

  const viewStation = (
    station
  ) => {
    setSelectedStation(
      station
    );

    setShowMap(true);

    setFocusLocation({
      lat: station.lat,

      lng: station.lng,

      zoom: 14,

      city: station.city,
    });
  };

  /* =====================================================
     RANDOM STATION
  ===================================================== */

  const chooseRandomStation =
    () => {
      const index =
        Math.floor(
          Math.random() *
            STATIONS.length
        );

      viewStation(
        STATIONS[index]
      );
    };

  /* =====================================================
     MY LOCATION
  ===================================================== */

  const useMyLocation = () => {
    if (mapRef.current) {
      mapRef.current.useMyLocation();
    }
  };

  /* =====================================================
     REAL GOOGLE STATION
  ===================================================== */

  const viewRealPlace =
    (place) => {
      setSelectedStation(
        null
      );

      setShowMap(true);

      setFocusLocation({
        lat:
          place.location.lat,

        lng:
          place.location.lng,

        zoom: 16,

        city:
          place.name,
      });
    };

  return (
    <div className="page">
      {/* =================================================
          HEADER
      ================================================= */}

      <div className="page-heading">
        <div>
          <span className="eyebrow">
            NETWORK
          </span>

          <h1>
            Charging Stations
          </h1>

          <p>
            Discover and monitor
            charging stations across
            your network.
          </p>
        </div>

        <div className="heading-actions">
          <button
            type="button"
            className="glass-button"
            onClick={
              chooseRandomStation
            }
          >
            <Shuffle size={16} />

            Random Station
          </button>

          <button
            type="button"
            className="primary-button"
            onClick={openMap}
          >
            <MapPin size={17} />

            Map View
          </button>
        </div>
      </div>

      {/* =================================================
          ANALYTICS
      ================================================= */}

      <div className="station-overview">
        <div className="mini-overview-card">
          <div className="mini-overview-icon cyan">
            <Zap size={20} />
          </div>

          <div>
            <span>
              Total Stations
            </span>

            <strong>
              {staticAnalytics.total}
            </strong>
          </div>
        </div>

        <div className="mini-overview-card">
          <div className="mini-overview-icon green">
            <CircleCheck size={20} />
          </div>

          <div>
            <span>
              Available
            </span>

            <strong>
              {staticAnalytics.available}
            </strong>
          </div>
        </div>

        <div className="mini-overview-card">
          <div className="mini-overview-icon purple">
            <BatteryCharging size={20} />
          </div>

          <div>
            <span>
              Charging
            </span>

            <strong>
              {staticAnalytics.charging}
            </strong>
          </div>
        </div>

        <div className="mini-overview-card">
          <div className="mini-overview-icon orange">
            <SlidersHorizontal size={20} />
          </div>

          <div>
            <span>
              Maintenance
            </span>

            <strong>
              {staticAnalytics.maintenance}
            </strong>
          </div>
        </div>
      </div>

      <GlassCard className="station-page-card">
        {/* =================================================
            SEARCH TOOLBAR
        ================================================= */}

        <div className="station-toolbar">
          <div className="station-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search Chennai, Coimbatore, Vadalur..."
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
            />

            {search && (
              <button
                type="button"
                className="search-clear"
                onClick={() =>
                  setSearch("")
                }
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="station-toolbar-actions">
            <button
              type="button"
              className="glass-button"
              onClick={
                useMyLocation
              }
            >
              <LocateFixed size={16} />

              My Location
            </button>

            <button
              type="button"
              className="glass-button"
              onClick={
                chooseRandomStation
              }
            >
              <Shuffle size={16} />

              Random
            </button>

            <button
              type="button"
              className="glass-button"
            >
              <SlidersHorizontal size={16} />

              Filters
            </button>
          </div>
        </div>

        {/* =================================================
            REAL DATA BANNER
        ================================================= */}

        <div className="real-data-banner">
          <div className="real-data-status">
            <span></span>

            GOOGLE MAPS READY
          </div>

          <p>
            View a station to open its
            geographic location.
          </p>
        </div>

        {/* =================================================
            MAP VIEW
        ================================================= */}

        {showMap ? (
          <div className="map-view-layout">
            {/* -------------------------------------------
                SIDE PANEL
            ------------------------------------------- */}

            <div className="map-side-panel">
              <div className="map-panel-header">
                <div>
                  <span className="eyebrow">
                    LIVE MAP
                  </span>

                  <h2>
                    Charging Locations
                  </h2>

                  <p>
                    Select a location
                    to view it.
                  </p>
                </div>

                <button
                  type="button"
                  className="row-more"
                  onClick={closeMap}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="map-results">
                {filteredStations.map(
                  (station) => (
                    <button
                      type="button"
                      key={
                        station.id
                      }
                      className={`map-result-card ${
                        selectedStation?.id ===
                        station.id
                          ? "selected"
                          : ""
                      }`}
                      onClick={() =>
                        viewStation(
                          station
                        )
                      }
                    >
                      <div className="map-result-icon">
                        <Zap size={18} />
                      </div>

                      <div className="map-result-content">
                        <strong>
                          {
                            station.name
                          }
                        </strong>

                        <span>
                          <MapPin
                            size={12}
                          />

                          {
                            station.city
                          }
                        </span>

                        <div className="map-result-meta">
                          <span>
                            {
                              station.available
                            }
                            /
                            {
                              station.total
                            }{" "}
                            ports
                          </span>

                          <span>
                            {
                              station.power
                            }{" "}
                            kW
                          </span>
                        </div>
                      </div>
                    </button>
                  )
                )}
              </div>

              <div className="map-side-actions">
                <button
                  type="button"
                  className="primary-button"
                  onClick={
                    chooseRandomStation
                  }
                >
                  <Shuffle
                    size={16}
                  />

                  Random
                </button>

                <button
                  type="button"
                  className="glass-button"
                  onClick={
                    useMyLocation
                  }
                >
                  <LocateFixed
                    size={16}
                  />

                  Locate
                </button>
              </div>
            </div>

            {/* -------------------------------------------
                GOOGLE MAP
            ------------------------------------------- */}

            <div className="map-main-area">
              <GoogleMap
                ref={mapRef}
                searchQuery={search}
                focusLocation={
                  focusLocation
                }
                onPlacesChange={
                  setRealPlaces
                }
              />

              {/* -----------------------------------------
                  SELECTED STATION
              ----------------------------------------- */}

              {selectedStation && (
                <div className="selected-station-panel">
                  <div className="selected-station-icon">
                    <Zap size={22} />
                  </div>

                  <div className="selected-station-info">
                    <span>
                      SELECTED LOCATION
                    </span>

                    <strong>
                      {
                        selectedStation.name
                      }
                    </strong>

                    <p>
                      <MapPin
                        size={12}
                      />

                      {
                        selectedStation.area
                      }
                      ,{" "}
                      {
                        selectedStation.city
                      }
                    </p>
                  </div>

                  <div className="selected-station-stats">
                    <div>
                      <span>
                        Available
                      </span>

                      <strong>
                        {
                          selectedStation.available
                        }
                        /
                        {
                          selectedStation.total
                        }
                      </strong>
                    </div>

                    <div>
                      <span>
                        Power
                      </span>

                      <strong>
                        {
                          selectedStation.power
                        }{" "}
                        kW
                      </strong>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="primary-button"
                    onClick={() =>
                      window.open(
                        `https://www.google.com/maps/dir/?api=1&destination=${selectedStation.lat},${selectedStation.lng}`,
                        "_blank",
                        "noopener,noreferrer"
                      )
                    }
                  >
                    <Navigation
                      size={15}
                    />

                    Directions
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <>
            {/* =================================================
                STATION CARDS
            ================================================= */}

            <div className="station-grid">
              {filteredStations.map(
                (station) => (
                  <div
                    className="station-card real-station-card"
                    key={
                      station.id
                    }
                  >
                    <div className="station-card-top">
                      <div className="station-card-icon">
                        <Zap
                          size={21}
                        />
                      </div>

                      <div
                        className={`station-status ${station.status.toLowerCase()}`}
                      >
                        <span></span>

                        {
                          station.status
                        }
                      </div>

                      <button
                        type="button"
                        className="row-more"
                      >
                        <MoreHorizontal
                          size={18}
                        />
                      </button>
                    </div>

                    <h3>
                      {
                        station.name
                      }
                    </h3>

                    <div className="station-location">
                      <MapPin
                        size={14}
                      />

                      {
                        station.city
                      }

                      {" • "}

                      {
                        station.area
                      }
                    </div>

                    <div className="station-card-divider"></div>

                    <div className="station-card-stats">
                      <div>
                        <span>
                          Available
                        </span>

                        <strong>
                          {
                            station.available
                          }
                          /
                          {
                            station.total
                          }
                        </strong>
                      </div>

                      <div>
                        <span>
                          Power
                        </span>

                        <strong>
                          {
                            station.power
                          }{" "}
                          kW
                        </strong>
                      </div>
                    </div>

                    {/* =======================================
                        THIS IS THE IMPORTANT BUTTON
                    ======================================= */}

                    <button
                      type="button"
                      className="station-details-button"
                      onClick={() =>
                        viewStation(
                          station
                        )
                      }
                    >
                      View Station

                      <Navigation
                        size={15}
                      />
                    </button>
                  </div>
                )
              )}
            </div>

            {filteredStations.length ===
              0 && (
              <div className="empty-state">
                <Search size={32} />

                <h3>
                  Station not found
                </h3>

                <p>
                  Try Chennai,
                  Coimbatore,
                  Cuddalore or
                  Vadalur.
                </p>
              </div>
            )}

            {/* =================================================
                MAP LAUNCH
            ================================================= */}

            <div className="map-launch-card">
              <div className="map-launch-icon">
                <MapPin
                  size={26}
                />
              </div>

              <div>
                <strong>
                  Explore charging
                  locations
                </strong>

                <span>
                  Open Google Maps
                  around Chennai,
                  Coimbatore and
                  other locations.
                </span>
              </div>

              <button
                type="button"
                className="primary-button"
                onClick={
                  openMap
                }
              >
                <Navigation
                  size={16}
                />

                Open Map
              </button>
            </div>
          </>
        )}
      </GlassCard>
    </div>
  );
}

export default ChargingStations;