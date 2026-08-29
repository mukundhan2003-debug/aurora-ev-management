import React, {
  useMemo,
  useState,
} from "react";

import {
  Zap,
  BatteryCharging,
  Leaf,
  Activity,
  RefreshCw,
  Download,
  CalendarDays,
  Sun,
  Waves,
  Battery,
  TrendingUp,
  MapPin,
} from "lucide-react";

import GlassCard from "../components/GlassCard";

const ENERGY_DATA = {
  7: [
    { day: "Mon", value: 31.8 },
    { day: "Tue", value: 38.4 },
    { day: "Wed", value: 35.2 },
    { day: "Thu", value: 42.7 },
    { day: "Fri", value: 39.4 },
    { day: "Sat", value: 46.1 },
    { day: "Sun", value: 44.8 },
  ],

  30: [
    { day: "01", value: 22.4 },
    { day: "04", value: 31.8 },
    { day: "07", value: 28.7 },
    { day: "10", value: 37.2 },
    { day: "13", value: 32.4 },
    { day: "16", value: 41.3 },
    { day: "19", value: 35.6 },
    { day: "22", value: 44.5 },
    { day: "25", value: 39.2 },
    { day: "28", value: 47.1 },
    { day: "30", value: 49.4 },
  ],

  90: [
    { day: "May", value: 238.4 },
    { day: "Jun", value: 276.2 },
    { day: "Jul", value: 319.8 },
    { day: "Aug", value: 342.6 },
  ],
};

const INITIAL_SOURCES = [
  {
    id: 1,
    name: "Solar Energy",
    description: "Clean generation",
    percentage: 62,
    icon: Sun,
    type: "renewable",
  },

  {
    id: 2,
    name: "Grid Energy",
    description: "Utility supply",
    percentage: 28,
    icon: Waves,
    type: "grid",
  },

  {
    id: 3,
    name: "Battery Storage",
    description: "Stored energy",
    percentage: 10,
    icon: Battery,
    type: "battery",
  },
];

function EnergyAnalytics() {
  const [range, setRange] =
    useState(30);

  const [sources, setSources] =
    useState(INITIAL_SOURCES);

  const [lastUpdated, setLastUpdated] =
    useState(new Date());

  const [hoveredBar, setHoveredBar] =
    useState(null);

  /* =====================================================
     CHART DATA
  ===================================================== */

  const chartData =
    ENERGY_DATA[range];

  const maxValue =
    Math.max(
      ...chartData.map(
        (item) => item.value
      )
    );

  /* =====================================================
     ANALYTICS
  ===================================================== */

  const analytics = useMemo(() => {
    const total =
      chartData.reduce(
        (sum, item) =>
          sum + item.value,
        0
      );

    const average =
      total / chartData.length;

    const solar =
      sources.find(
        (item) =>
          item.name ===
          "Solar Energy"
      )?.percentage || 0;

    const renewable =
      sources
        .filter(
          (item) =>
            item.type ===
            "renewable"
        )
        .reduce(
          (sum, item) =>
            sum + item.percentage,
          0
        );

    const co2 =
      total * 0.262;

    const efficiency =
      Math.min(
        99.9,
        84 +
          renewable * 0.15
      );

    return {
      total,
      average,
      co2,
      efficiency,
      renewable,
      solar,
    };
  }, [chartData, sources]);

  /* =====================================================
     REFRESH
  ===================================================== */

  const refreshAnalytics = () => {
    setSources((current) =>
      current.map(
        (source) => ({
          ...source,
          percentage:
            source.percentage +
            Math.floor(
              Math.random() * 3
            ) -
            1,
        })
      )
    );

    setLastUpdated(
      new Date()
    );
  };

  /* =====================================================
     RANGE
  ===================================================== */

  const changeRange = (
    value
  ) => {
    setRange(value);

    setLastUpdated(
      new Date()
    );
  };

  /* =====================================================
     EXPORT CSV
  ===================================================== */

  const exportAnalytics = () => {
    const headers = [
      "Period",
      "Energy Delivered MWh",
      "Solar %",
      "Grid %",
      "Battery %",
      "Renewable %",
      "CO2 Saved Tonnes",
      "Network Efficiency %",
    ];

    const rows =
      chartData.map(
        (item) => [
          item.day,
          item.value.toFixed(2),
          analytics.solar,
          sources.find(
            (source) =>
              source.name ===
              "Grid Energy"
          )?.percentage || 0,
          sources.find(
            (source) =>
              source.name ===
              "Battery Storage"
          )?.percentage || 0,
          analytics.renewable,
          analytics.co2.toFixed(
            2
          ),
          analytics.efficiency.toFixed(
            1
          ),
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
      `aurora-energy-analytics-${range}-days.csv`;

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
     FORMAT
  ===================================================== */

  const updatedTime =
    lastUpdated.toLocaleTimeString(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }
    );

  return (
    <div className="page energy-analytics-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="page-heading">

        <div>
          <span className="eyebrow">
            ANALYTICS
          </span>

          <h1>
            Energy Analytics
          </h1>

          <p>
            Understand energy
            consumption, charging
            demand and
            sustainability.
          </p>
        </div>

        <div className="analytics-header-actions">

          <div className="analytics-range">

            <CalendarDays
              size={15}
            />

            <select
              value={range}
              onChange={(event) =>
                changeRange(
                  Number(
                    event.target.value
                  )
                )
              }
            >
              <option value={7}>
                Last 7 Days
              </option>

              <option value={30}>
                Last 30 Days
              </option>

              <option value={90}>
                Last 90 Days
              </option>
            </select>

          </div>

          <button
            type="button"
            className="analytics-refresh"
            onClick={
              refreshAnalytics
            }
          >
            <RefreshCw
              size={15}
            />
          </button>

        </div>

      </div>

      {/* =================================================
          STAT CARDS
      ================================================= */}

      <div className="analytics-stats">

        <div className="analytics-stat-card cyan">

          <div className="analytics-stat-top">

            <div className="analytics-stat-icon">
              <Zap
                size={21}
              />
            </div>

            <span className="analytics-change">
              +14.8%
            </span>

          </div>

          <strong>
            {analytics.total.toFixed(
              1
            )}{" "}
            MWh
          </strong>

          <b>
            Energy Delivered
          </b>

          <small>
            This period
          </small>

        </div>

        <div className="analytics-stat-card purple">

          <div className="analytics-stat-top">

            <div className="analytics-stat-icon">
              <BatteryCharging
                size={21}
              />
            </div>

            <span className="analytics-change">
              +5.4%
            </span>

          </div>

          <strong>
            {(
              analytics.average *
              0.82
            ).toFixed(1)}{" "}
            kWh
          </strong>

          <b>
            Average Session
          </b>

          <small>
            Per charging session
          </small>

        </div>

        <div className="analytics-stat-card green">

          <div className="analytics-stat-top">

            <div className="analytics-stat-icon">
              <Leaf
                size={21}
              />
            </div>

            <span className="analytics-change">
              +18.2%
            </span>

          </div>

          <strong>
            {analytics.co2.toFixed(
              1
            )}{" "}
            t
          </strong>

          <b>
            CO₂ Saved
          </b>

          <small>
            Equivalent emissions
          </small>

        </div>

        <div className="analytics-stat-card orange">

          <div className="analytics-stat-top">

            <div className="analytics-stat-icon">
              <Activity
                size={21}
              />
            </div>

            <span className="analytics-change">
              +2.1%
            </span>

          </div>

          <strong>
            {analytics.efficiency.toFixed(
              1
            )}%
          </strong>

          <b>
            Network Efficiency
          </b>

          <small>
            Energy utilization
          </small>

        </div>

      </div>

      {/* =================================================
          ANALYTICS GRID
      ================================================= */}

      <div className="analytics-main-grid">

        {/* =================================================
            ENERGY CONSUMPTION
        ================================================= */}

        <GlassCard className="energy-chart-card">

          <div className="analytics-card-header">

            <div>
              <h2>
                Energy Consumption
              </h2>

              <p>
                {range === 90
                  ? "Monthly network consumption"
                  : "Daily network consumption"}
              </p>
            </div>

            <div className="analytics-chart-value">

              <span>
                TOTAL
              </span>

              <strong>
                {analytics.total.toFixed(
                  1
                )}{" "}
                MWh
              </strong>

            </div>

          </div>

          {/* CHART */}

          <div className="energy-chart">

            <div className="chart-y-axis">

              <span>
                {Math.ceil(
                  maxValue
                )} MWh
              </span>

              <span>
                {Math.ceil(
                  maxValue *
                    0.75
                )} MWh
              </span>

              <span>
                {Math.ceil(
                  maxValue *
                    0.5
                )} MWh
              </span>

              <span>
                {Math.ceil(
                  maxValue *
                    0.25
                )} MWh
              </span>

              <span>
                0
              </span>

            </div>

            <div className="chart-area">

              <div className="chart-grid-lines">

                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>

              </div>

              <div className="chart-bars">

                {chartData.map(
                  (
                    item,
                    index
                  ) => {

                    const height =
                      (item.value /
                        maxValue) *
                      100;

                    return (
                      <div
                        className="chart-bar-group"
                        key={
                          `${item.day}-${index}`
                        }
                        onMouseEnter={() =>
                          setHoveredBar(
                            index
                          )
                        }
                        onMouseLeave={() =>
                          setHoveredBar(
                            null
                          )
                        }
                      >

                        {hoveredBar ===
                          index && (
                          <div className="chart-tooltip">

                            <strong>
                              {
                                item.value
                              }{" "}
                              MWh
                            </strong>

                            <span>
                              {
                                item.day
                              }
                            </span>

                          </div>
                        )}

                        <div
                          className="chart-bar"
                          style={{
                            height: `${height}%`,
                          }}
                        >
                          <div></div>
                        </div>

                        <span className="chart-label">
                          {
                            item.day
                          }
                        </span>

                      </div>
                    );
                  }
                )}

              </div>

            </div>

          </div>

          <div className="chart-footer">

            <div>
              <span>
                <i></i>
                Energy delivered
              </span>

              <span>
                Peak{" "}
                <strong>
                  {maxValue.toFixed(
                    1
                  )}{" "}
                  MWh
                </strong>
              </span>
            </div>

            <span className="chart-uptrend">
              <TrendingUp
                size={12}
              />

              +14.8% vs previous
              period
            </span>

          </div>

        </GlassCard>

        {/* =================================================
            ENERGY SOURCES
        ================================================= */}

        <GlassCard className="energy-sources-card">

          <div className="analytics-card-header">

            <div>
              <h2>
                Energy Sources
              </h2>

              <p>
                Current energy mix
              </p>
            </div>

            <span className="source-live">
              LIVE
            </span>

          </div>

          <div className="energy-sources">

            {sources.map(
              (source) => {

                const Icon =
                  source.icon;

                return (
                  <div
                    className="energy-source"
                    key={
                      source.id
                    }
                  >

                    <div className="source-top">

                      <div className="source-info">

                        <div
                          className={`source-icon ${source.type}`}
                        >
                          <Icon
                            size={18}
                          />
                        </div>

                        <div>

                          <strong>
                            {
                              source.name
                            }
                          </strong>

                          <span>
                            {
                              source.description
                            }
                          </span>

                        </div>

                      </div>

                      <strong className="source-percentage">
                        {
                          source.percentage
                        }%
                      </strong>

                    </div>

                    <div className="source-progress">

                      <div
                        style={{
                          width: `${source.percentage}%`,
                        }}
                      ></div>

                    </div>

                  </div>
                );
              }
            )}

          </div>

          <div className="renewable-card">

            <div>

              <span>
                Renewable
                contribution
              </span>

              <strong>
                {analytics.renewable}%
              </strong>

              <small>
                Clean energy used
                across Aurora
                network
              </small>

            </div>

            <div className="renewable-icon">
              <Leaf
                size={23}
              />
            </div>

          </div>

          <div className="source-location">

            <MapPin
              size={13}
            />

            <span>
              Chennai + Coimbatore
              network
            </span>

          </div>

        </GlassCard>

      </div>

      {/* =================================================
          BOTTOM INSIGHTS
      ================================================= */}

      <div className="analytics-insights">

        <GlassCard className="analytics-insight-card">

          <div className="insight-icon cyan">
            <Zap
              size={18}
            />
          </div>

          <div>
            <span>
              ENERGY PEAK
            </span>

            <strong>
              {maxValue.toFixed(
                1
              )}{" "}
              MWh
            </strong>

            <small>
              Highest consumption
              period
            </small>
          </div>

        </GlassCard>

        <GlassCard className="analytics-insight-card">

          <div className="insight-icon green">
            <Leaf
              size={18}
            />
          </div>

          <div>
            <span>
              CLEAN ENERGY
            </span>

            <strong>
              {analytics.renewable}%
            </strong>

            <small>
              Renewable
              contribution
            </small>
          </div>

        </GlassCard>

        <GlassCard className="analytics-insight-card">

          <div className="insight-icon purple">
            <BatteryCharging
              size={18}
            />
          </div>

          <div>
            <span>
              NETWORK LOAD
            </span>

            <strong>
              {(analytics.average *
                1.72).toFixed(
                1
              )}{" "}
              MW
            </strong>

            <small>
              Average network
              demand
            </small>
          </div>

        </GlassCard>

        <GlassCard className="analytics-insight-card export-insight">

          <div>
            <span>
              DATA EXPORT
            </span>

            <strong>
              {range}-DAY REPORT
            </strong>

            <small>
              Download current
              analytics
            </small>
          </div>

          <button
            type="button"
            onClick={
              exportAnalytics
            }
          >
            <Download
              size={16}
            />

            Export
          </button>

        </GlassCard>

      </div>

      <div className="analytics-updated">

        <span></span>

        Analytics updated{" "}
        {updatedTime}

      </div>

    </div>
  );
}

export default EnergyAnalytics;