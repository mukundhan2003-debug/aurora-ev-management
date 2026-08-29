import React, { useMemo, useState } from "react";

import {
  ArrowDownToLine,
  CheckCircle2,
  CreditCard,
  IndianRupee,
  MoreHorizontal,
  RefreshCw,
  Search,
  TrendingUp,
  X,
  Zap,
  Clock3,
  MapPin,
  Car,
  Receipt,
} from "lucide-react";

import GlassCard from "../components/GlassCard";

const INITIAL_TRANSACTIONS = [
  {
    id: "#TXN-92841",
    vehicle: "Tesla Model 3",
    registration: "TN 09 AB 4521",
    station: "Aurora Central Hub",
    location: "Chennai Central",
    amount: 184,
    energy: 30.7,
    duration: 24,
    paymentMethod: "UPI",
    date: "Today, 11:42 AM",
    status: "Completed",
  },

  {
    id: "#TXN-92840",
    vehicle: "Hyundai IONIQ 5",
    registration: "TN 38 CD 7822",
    station: "Green Park Station",
    location: "Anna Nagar, Chennai",
    amount: 142,
    energy: 23.6,
    duration: 18,
    paymentMethod: "Credit Card",
    date: "Today, 11:28 AM",
    status: "Completed",
  },

  {
    id: "#TXN-92839",
    vehicle: "Tata Nexon EV",
    registration: "TN 01 EF 9214",
    station: "Tech Valley Hub",
    location: "Taramani, Chennai",
    amount: 118,
    energy: 19.7,
    duration: 31,
    paymentMethod: "UPI",
    date: "Today, 10:51 AM",
    status: "Completed",
  },

  {
    id: "#TXN-92838",
    vehicle: "MG ZS EV",
    registration: "TN 22 GH 3308",
    station: "Airport EV Station",
    location: "Chennai Airport",
    amount: 226,
    energy: 37.6,
    duration: 12,
    paymentMethod: "UPI",
    date: "Today, 10:32 AM",
    status: "Completed",
  },

  {
    id: "#TXN-92837",
    vehicle: "BYD Atto 3",
    registration: "TN 37 JK 6240",
    station: "Coimbatore EV Hub",
    location: "Gandhipuram, Coimbatore",
    amount: 164,
    energy: 27.3,
    duration: 28,
    paymentMethod: "Debit Card",
    date: "Today, 10:14 AM",
    status: "Completed",
  },

  {
    id: "#TXN-92836",
    vehicle: "Tata Tiago EV",
    registration: "TN 66 LM 5178",
    station: "Coimbatore Airport EV",
    location: "Coimbatore Airport",
    amount: 91,
    energy: 15.2,
    duration: 21,
    paymentMethod: "UPI",
    date: "Today, 09:48 AM",
    status: "Completed",
  },

  {
    id: "#TXN-92835",
    vehicle: "Mahindra XUV400 EV",
    registration: "TN 32 NP 4812",
    station: "Avinashi Road Charge",
    location: "Avinashi Road, Coimbatore",
    amount: 102,
    energy: 17.0,
    duration: 16,
    paymentMethod: "UPI",
    date: "Today, 09:22 AM",
    status: "Completed",
  },

  {
    id: "#TXN-92834",
    vehicle: "Kia EV6",
    registration: "TN 10 QR 6741",
    station: "OMR Fast Charge",
    location: "Sholinganallur, Chennai",
    amount: 248,
    energy: 41.3,
    duration: 34,
    paymentMethod: "Credit Card",
    date: "Today, 08:57 AM",
    status: "Pending",
  },

  {
    id: "#TXN-92833",
    vehicle: "Volvo XC40 Recharge",
    registration: "TN 12 ST 9124",
    station: "Coimbatore EV Hub",
    location: "RS Puram, Coimbatore",
    amount: 196,
    energy: 32.6,
    duration: 26,
    paymentMethod: "UPI",
    date: "Today, 08:31 AM",
    status: "Completed",
  },

  {
    id: "#TXN-92832",
    vehicle: "Citroen eC3",
    registration: "TN 45 UV 2019",
    station: "Chennai Green Charge",
    location: "Velachery, Chennai",
    amount: 87,
    energy: 14.5,
    duration: 22,
    paymentMethod: "UPI",
    date: "Today, 08:04 AM",
    status: "Failed",
  },
];

function Payments() {
  const [transactions, setTransactions] = useState(
    INITIAL_TRANSACTIONS
  );

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState(
    "All"
  );

  const [selectedTransaction, setSelectedTransaction] =
    useState(null);

  const [showDetails, setShowDetails] =
    useState(false);

  const [lastUpdated, setLastUpdated] =
    useState(new Date());

  /* =====================================================
     FILTER
  ===================================================== */

  const filteredTransactions = useMemo(() => {
    const query = search.toLowerCase().trim();

    return transactions.filter((transaction) => {
      const matchesSearch =
        !query ||
        transaction.id.toLowerCase().includes(query) ||
        transaction.vehicle
          .toLowerCase()
          .includes(query) ||
        transaction.registration
          .toLowerCase()
          .includes(query) ||
        transaction.station
          .toLowerCase()
          .includes(query) ||
        transaction.location
          .toLowerCase()
          .includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        transaction.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [transactions, search, statusFilter]);

  /* =====================================================
     ANALYTICS
  ===================================================== */

  const analytics = useMemo(() => {
    const completed = transactions.filter(
      (transaction) =>
        transaction.status === "Completed"
    );

    const revenue = completed.reduce(
      (sum, transaction) =>
        sum + transaction.amount,
      0
    );

    const transactionCount = completed.length;

    const averagePayment =
      transactionCount > 0
        ? revenue / transactionCount
        : 0;

    const pending = transactions.filter(
      (transaction) =>
        transaction.status === "Pending"
    ).length;

    const failed = transactions.filter(
      (transaction) =>
        transaction.status === "Failed"
    ).length;

    return {
      revenue,
      transactionCount,
      averagePayment,
      pending,
      failed,
    };
  }, [transactions]);

  /* =====================================================
     VIEW TRANSACTION
  ===================================================== */

  const viewTransaction = (transaction) => {
    setSelectedTransaction(transaction);
    setShowDetails(true);
  };

  /* =====================================================
     REFRESH
  ===================================================== */

  const refreshPayments = () => {
    setTransactions((current) =>
      current.map((transaction) => {
        if (
          transaction.status !== "Completed"
        ) {
          return transaction;
        }

        const variation =
          Math.floor(
            Math.random() * 7
          ) - 3;

        return {
          ...transaction,
          amount: Math.max(
            50,
            transaction.amount +
              variation
          ),
        };
      })
    );

    setLastUpdated(new Date());
  };

  /* =====================================================
     MARK PENDING AS COMPLETED
  ===================================================== */

  const completePayment = (id) => {
    setTransactions((current) =>
      current.map((transaction) =>
        transaction.id === id
          ? {
              ...transaction,
              status: "Completed",
            }
          : transaction
      )
    );

    setShowDetails(false);
  };

  /* =====================================================
     EXPORT CSV
  ===================================================== */

  const exportPayments = () => {
    const headers = [
      "Transaction ID",
      "Vehicle",
      "Registration",
      "Station",
      "Location",
      "Amount INR",
      "Energy kWh",
      "Duration Minutes",
      "Payment Method",
      "Date",
      "Status",
    ];

    const rows = filteredTransactions.map(
      (transaction) => [
        transaction.id,
        transaction.vehicle,
        transaction.registration,
        transaction.station,
        transaction.location,
        transaction.amount,
        transaction.energy,
        transaction.duration,
        transaction.paymentMethod,
        transaction.date,
        transaction.status,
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
              `"${String(value).replace(
                /"/g,
                '""'
              )}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(
      [csv],
      {
        type:
          "text/csv;charset=utf-8;",
      }
    );

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      `aurora-payment-report-${new Date()
        .toISOString()
        .slice(0, 10)}.csv`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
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

  return (
    <div className="page payments-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="page-heading">

        <div>
          <span className="eyebrow">
            FINANCE
          </span>

          <h1>
            Payments
          </h1>

          <p>
            Track revenue and charging
            transactions.
          </p>
        </div>

        <div className="payments-header-actions">

          <button
            type="button"
            className="payment-export-top"
            onClick={exportPayments}
          >
            <ArrowDownToLine
              size={15}
            />

            Export Report
          </button>

        </div>

      </div>

      {/* =================================================
          STAT CARDS
      ================================================= */}

      <div className="payment-stats">

        <div className="payment-stat-card green">

          <div className="payment-stat-top">

            <div className="payment-stat-icon">
              <IndianRupee
                size={21}
              />
            </div>

            <span className="payment-growth">
              +14.2%
            </span>

          </div>

          <strong>
            ₹
            {analytics.revenue.toLocaleString(
              "en-IN"
            )}
          </strong>

          <b>
            Today's Revenue
          </b>

          <small>
            Charging revenue
          </small>

        </div>

        <div className="payment-stat-card cyan">

          <div className="payment-stat-top">

            <div className="payment-stat-icon">
              <Receipt
                size={21}
              />
            </div>

            <span className="payment-growth">
              +9.8%
            </span>

          </div>

          <strong>
            {analytics.transactionCount.toLocaleString(
              "en-IN"
            )}
          </strong>

          <b>
            Transactions
          </b>

          <small>
            Completed today
          </small>

        </div>

        <div className="payment-stat-card purple">

          <div className="payment-stat-top">

            <div className="payment-stat-icon">
              <CreditCard
                size={21}
              />
            </div>

            <span className="payment-growth">
              +4.3%
            </span>

          </div>

          <strong>
            ₹
            {Math.round(
              analytics.averagePayment
            ).toLocaleString(
              "en-IN"
            )}
          </strong>

          <b>
            Average Payment
          </b>

          <small>
            Per transaction
          </small>

        </div>

        <div className="payment-stat-card orange">

          <div className="payment-stat-top">

            <div className="payment-stat-icon">
              <TrendingUp
                size={21}
              />
            </div>

            <span className="payment-growth">
              +3.1%
            </span>

          </div>

          <strong>
            18.6%
          </strong>

          <b>
            Revenue Growth
          </b>

          <small>
            Compared to last month
          </small>

        </div>

      </div>

      {/* =================================================
          TRANSACTIONS CARD
      ================================================= */}

      <GlassCard className="payments-container">

        <div className="payments-card-header">

          <div>
            <h2>
              Recent Transactions
            </h2>

            <p>
              Latest charging payments
            </p>
          </div>

          <div className="payment-updated">
            <span></span>

            Updated {updatedTime}
          </div>

        </div>

        {/* =================================================
            TOOLBAR
        ================================================= */}

        <div className="payment-toolbar">

          <div className="payment-search">

            <Search
              size={16}
            />

            <input
              type="text"
              placeholder="Search transaction, vehicle or station..."
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
            />

          </div>

          <div className="payment-filters">

            <button
              type="button"
              className={
                statusFilter ===
                "All"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setStatusFilter(
                  "All"
                )
              }
            >
              All
            </button>

            <button
              type="button"
              className={
                statusFilter ===
                "Completed"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setStatusFilter(
                  "Completed"
                )
              }
            >
              Completed
            </button>

            <button
              type="button"
              className={
                statusFilter ===
                "Pending"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setStatusFilter(
                  "Pending"
                )
              }
            >
              Pending
            </button>

            <button
              type="button"
              className={
                statusFilter ===
                "Failed"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setStatusFilter(
                  "Failed"
                )
              }
            >
              Failed
            </button>

          </div>

          <button
            type="button"
            className="payment-refresh"
            onClick={
              refreshPayments
            }
          >
            <RefreshCw
              size={14}
            />

            Refresh
          </button>

        </div>

        {/* =================================================
            TABLE
        ================================================= */}

        <div className="payment-table-wrapper">

          <table className="payment-table">

            <thead>

              <tr>

                <th>
                  TRANSACTION
                </th>

                <th>
                  VEHICLE
                </th>

                <th>
                  STATION
                </th>

                <th>
                  AMOUNT
                </th>

                <th>
                  DATE
                </th>

                <th>
                  STATUS
                </th>

                <th></th>

              </tr>

            </thead>

            <tbody>

              {filteredTransactions.map(
                (transaction) => (
                  <tr
                    key={
                      transaction.id
                    }
                  >

                    {/* TRANSACTION */}

                    <td>

                      <div className="transaction-id">

                        <div className="transaction-icon">
                          <Receipt
                            size={15}
                          />
                        </div>

                        <div>
                          <strong>
                            {
                              transaction.id
                            }
                          </strong>

                          <span>
                            {
                              transaction.paymentMethod
                            }
                          </span>
                        </div>

                      </div>

                    </td>

                    {/* VEHICLE */}

                    <td>

                      <div className="payment-vehicle">

                        <div className="payment-car-icon">
                          <Car
                            size={15}
                          />
                        </div>

                        <div>

                          <strong>
                            {
                              transaction.vehicle
                            }
                          </strong>

                          <span>
                            {
                              transaction.registration
                            }
                          </span>

                        </div>

                      </div>

                    </td>

                    {/* STATION */}

                    <td>

                      <div className="payment-station">

                        <MapPin
                          size={14}
                        />

                        <div>

                          <strong>
                            {
                              transaction.station
                            }
                          </strong>

                          <span>
                            {
                              transaction.location
                            }
                          </span>

                        </div>

                      </div>

                    </td>

                    {/* AMOUNT */}

                    <td>

                      <strong className="payment-amount">
                        ₹
                        {transaction.amount.toLocaleString(
                          "en-IN"
                        )}
                        .00
                      </strong>

                    </td>

                    {/* DATE */}

                    <td>

                      <div className="payment-date">

                        <Clock3
                          size={13}
                        />

                        {
                          transaction.date
                        }

                      </div>

                    </td>

                    {/* STATUS */}

                    <td>

                      <span
                        className={`payment-status ${transaction.status.toLowerCase()}`}
                      >

                        {transaction.status ===
                        "Completed" ? (
                          <CheckCircle2
                            size={13}
                          />
                        ) : transaction.status ===
                          "Pending" ? (
                          <Clock3
                            size={13}
                          />
                        ) : (
                          <X
                            size={13}
                          />
                        )}

                        {
                          transaction.status
                        }

                      </span>

                    </td>

                    {/* ACTION */}

                    <td>

                      <button
                        type="button"
                        className="payment-more"
                        onClick={() =>
                          viewTransaction(
                            transaction
                          )
                        }
                      >
                        <MoreHorizontal
                          size={16}
                        />
                      </button>

                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

          {filteredTransactions.length ===
            0 && (
            <div className="payment-empty">

              <Receipt
                size={32}
              />

              <strong>
                No transactions
                found
              </strong>

              <span>
                Try changing your
                search or filter.
              </span>

            </div>
          )}

        </div>

        {/* =================================================
            FOOTER
        ================================================= */}

        <div className="payment-footer">

          <span>
            Showing{" "}
            <strong>
              {
                filteredTransactions.length
              }
            </strong>{" "}
            of{" "}
            <strong>
              {transactions.length}
            </strong>{" "}
            transactions
          </span>

          <span>
            Total revenue:{" "}
            <strong>
              ₹
              {analytics.revenue.toLocaleString(
                "en-IN"
              )}
            </strong>
          </span>

        </div>

      </GlassCard>

      {/* =================================================
          TRANSACTION MODAL
      ================================================= */}

      {showDetails &&
        selectedTransaction && (
          <div
            className="payment-modal-backdrop"
            onClick={() =>
              setShowDetails(
                false
              )
            }
          >

            <div
              className="payment-modal"
              onClick={(event) =>
                event.stopPropagation()
              }
            >

              <div className="payment-modal-header">

                <div>

                  <span className="eyebrow">
                    TRANSACTION
                  </span>

                  <h2>
                    {
                      selectedTransaction.id
                    }
                  </h2>

                  <p>
                    {
                      selectedTransaction.vehicle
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

              <div className="payment-modal-status">

                <span
                  className={`payment-status ${selectedTransaction.status.toLowerCase()}`}
                >

                  {selectedTransaction.status ===
                  "Completed" ? (
                    <CheckCircle2
                      size={13}
                    />
                  ) : selectedTransaction.status ===
                    "Pending" ? (
                    <Clock3
                      size={13}
                    />
                  ) : (
                    <X
                      size={13}
                    />
                  )}

                  {
                    selectedTransaction.status
                  }

                </span>

                <strong>
                  ₹
                  {selectedTransaction.amount.toLocaleString(
                    "en-IN"
                  )}
                  .00
                </strong>

              </div>

              <div className="payment-detail-grid">

                <div>
                  <span>
                    VEHICLE
                  </span>

                  <strong>
                    {
                      selectedTransaction.vehicle
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    REGISTRATION
                  </span>

                  <strong>
                    {
                      selectedTransaction.registration
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    STATION
                  </span>

                  <strong>
                    {
                      selectedTransaction.station
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    LOCATION
                  </span>

                  <strong>
                    {
                      selectedTransaction.location
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    ENERGY
                  </span>

                  <strong>
                    {
                      selectedTransaction.energy
                    }{" "}
                    kWh
                  </strong>
                </div>

                <div>
                  <span>
                    DURATION
                  </span>

                  <strong>
                    {
                      selectedTransaction.duration
                    }{" "}
                    min
                  </strong>
                </div>

                <div>
                  <span>
                    PAYMENT METHOD
                  </span>

                  <strong>
                    {
                      selectedTransaction.paymentMethod
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    DATE
                  </span>

                  <strong>
                    {
                      selectedTransaction.date
                    }
                  </strong>
                </div>

              </div>

              <div className="payment-receipt">

                <div className="payment-receipt-icon">
                  <Zap
                    size={18}
                  />
                </div>

                <div>

                  <span>
                    CHARGING PAYMENT
                  </span>

                  <strong>
                    Aurora EV Network
                  </strong>

                </div>

                <div className="payment-receipt-total">
                  ₹
                  {selectedTransaction.amount.toLocaleString(
                    "en-IN"
                  )}
                  .00
                </div>

              </div>

              <div className="payment-modal-actions">

                {selectedTransaction.status ===
                  "Pending" && (
                  <button
                    type="button"
                    className="payment-complete-button"
                    onClick={() =>
                      completePayment(
                        selectedTransaction.id
                      )
                    }
                  >
                    <CheckCircle2
                      size={15}
                    />

                    Mark Completed
                  </button>
                )}

                <button
                  type="button"
                  className="payment-close-button"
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

export default Payments;