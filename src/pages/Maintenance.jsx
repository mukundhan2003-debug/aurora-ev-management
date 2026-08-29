import React, { useMemo, useState } from "react";

import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Wrench,
  Plus,
  Search,
  SlidersHorizontal,
  MoreHorizontal,
  MapPin,
  UserRound,
  CalendarDays,
  Zap,
  X,
  Play,
  Check,
  Trash2,
  Eye,
  RotateCcw,
} from "lucide-react";

import GlassCard from "../components/GlassCard";

const INITIAL_TASKS = [
  {
    id: 1,
    station: "Coastal EV Point",
    charger: "DC Fast Charger #04",
    issue: "Power module diagnostics",
    priority: "High",
    technician: "Arun Kumar",
    scheduled: "Today, 04:30 PM",
    status: "In Progress",
    location: "ECR, Chennai",
    created: "Today",
    description:
      "DC fast charger is reporting intermittent power delivery and requires a complete power module inspection.",
  },

  {
    id: 2,
    station: "Green Park Station",
    charger: "Connector inspection",
    issue: "Connector inspection",
    priority: "Medium",
    technician: "Rahul S",
    scheduled: "Tomorrow, 10:00 AM",
    status: "Scheduled",
    location: "Anna Nagar, Chennai",
    created: "Yesterday",
    description:
      "Inspect charging connector condition, cable wear and connector locking mechanism.",
  },

  {
    id: 3,
    station: "Airport EV Station",
    charger: "Cooling system check",
    issue: "Cooling system check",
    priority: "Low",
    technician: "Vignesh R",
    scheduled: "Aug 24, 11:30 AM",
    status: "Scheduled",
    location: "Chennai Airport",
    created: "Aug 21",
    description:
      "Perform cooling fan, thermal sensor and ventilation inspection.",
  },

  {
    id: 4,
    station: "OMR Fast Charge",
    charger: "Power module diagnostics",
    issue: "Power module diagnostics",
    priority: "Medium",
    technician: "Karthik M",
    scheduled: "Aug 25, 02:00 PM",
    status: "Pending",
    location: "Sholinganallur, Chennai",
    created: "Aug 20",
    description:
      "Check power conversion module and charging output stability.",
  },

  {
    id: 5,
    station: "Coimbatore EV Hub",
    charger: "Cable replacement",
    issue: "Cable damage",
    priority: "High",
    technician: "Sanjay Kumar",
    scheduled: "Aug 26, 09:30 AM",
    status: "Pending",
    location: "Gandhipuram, Coimbatore",
    created: "Aug 21",
    description:
      "Replace damaged charging cable and verify connector output after replacement.",
  },

  {
    id: 6,
    station: "Coimbatore Airport EV",
    charger: "Communication fault",
    issue: "Communication error",
    priority: "Medium",
    technician: "Praveen K",
    scheduled: "Aug 27, 01:00 PM",
    status: "Completed",
    location: "Coimbatore Airport",
    created: "Aug 19",
    description:
      "Resolve charger communication failure and verify network connectivity.",
  },
];

function Maintenance() {
  const [tasks, setTasks] =
    useState(INITIAL_TASKS);

  const [search, setSearch] =
    useState("");

  const [priorityFilter, setPriorityFilter] =
    useState("All");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [showCreate, setShowCreate] =
    useState(false);

  const [selectedTask, setSelectedTask] =
    useState(null);

  const [showDetails, setShowDetails] =
    useState(false);

  const [form, setForm] = useState({
    station: "",
    charger: "",
    issue: "",
    priority: "Medium",
    technician: "",
    scheduled: "",
    location: "",
    description: "",
  });

  /* =====================================================
     ANALYTICS
  ===================================================== */

  const analytics = useMemo(() => {
    const openIssues = tasks.filter(
      (task) =>
        task.status === "Pending" ||
        task.status === "Scheduled"
    ).length;

    const inProgress = tasks.filter(
      (task) =>
        task.status === "In Progress"
    ).length;

    const completed = tasks.filter(
      (task) =>
        task.status === "Completed"
    ).length;

    return {
      openIssues,
      inProgress,
      completed,
      average: "4.2 hrs",
    };
  }, [tasks]);

  /* =====================================================
     FILTER
  ===================================================== */

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const query =
        search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        task.station
          .toLowerCase()
          .includes(query) ||
        task.issue
          .toLowerCase()
          .includes(query) ||
        task.technician
          .toLowerCase()
          .includes(query) ||
        task.location
          .toLowerCase()
          .includes(query);

      const matchesPriority =
        priorityFilter === "All" ||
        task.priority === priorityFilter;

      const matchesStatus =
        statusFilter === "All" ||
        task.status === statusFilter;

      return (
        matchesSearch &&
        matchesPriority &&
        matchesStatus
      );
    });
  }, [
    tasks,
    search,
    priorityFilter,
    statusFilter,
  ]);

  /* =====================================================
     CREATE TASK
  ===================================================== */

  const createTask = (event) => {
    event.preventDefault();

    if (
      !form.station ||
      !form.issue ||
      !form.technician ||
      !form.scheduled
    ) {
      return;
    }

    const newTask = {
      id: Date.now(),

      station: form.station,

      charger:
        form.charger ||
        "EV Charger",

      issue: form.issue,

      priority: form.priority,

      technician: form.technician,

      scheduled: form.scheduled,

      status: "Pending",

      location:
        form.location ||
        "Location not specified",

      created: "Just now",

      description:
        form.description ||
        "Maintenance task created from Aurora EV Network.",
    };

    setTasks((current) => [
      newTask,
      ...current,
    ]);

    setForm({
      station: "",
      charger: "",
      issue: "",
      priority: "Medium",
      technician: "",
      scheduled: "",
      location: "",
      description: "",
    });

    setShowCreate(false);
  };

  /* =====================================================
     UPDATE STATUS
  ===================================================== */

  const updateStatus = (
    id,
    status
  ) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? {
              ...task,
              status,
            }
          : task
      )
    );

    if (
      selectedTask?.id === id
    ) {
      setSelectedTask(
        (current) =>
          current
            ? {
                ...current,
                status,
              }
            : null
      );
    }
  };

  /* =====================================================
     DELETE TASK
  ===================================================== */

  const deleteTask = (id) => {
    setTasks((current) =>
      current.filter(
        (task) => task.id !== id
      )
    );

    if (
      selectedTask?.id === id
    ) {
      setSelectedTask(null);
      setShowDetails(false);
    }
  };

  /* =====================================================
     VIEW DETAILS
  ===================================================== */

  const viewTask = (task) => {
    setSelectedTask(task);
    setShowDetails(true);
  };

  /* =====================================================
     RESET FILTERS
  ===================================================== */

  const resetFilters = () => {
    setSearch("");
    setPriorityFilter("All");
    setStatusFilter("All");
  };

  return (
    <div className="page maintenance-page">
      {/* =================================================
          HEADER
      ================================================= */}

      <div className="page-heading">
        <div>
          <span className="eyebrow">
            OPERATIONS
          </span>

          <h1>
            Maintenance
          </h1>

          <p>
            Keep your charging
            infrastructure healthy
            and operational.
          </p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() =>
            setShowCreate(true)
          }
        >
          <Wrench size={17} />

          Create Task
        </button>
      </div>

      {/* =================================================
          STAT CARDS
      ================================================= */}

      <div className="maintenance-stats">
        <div className="maintenance-stat-card warning">
          <div className="maintenance-stat-top">
            <div className="maintenance-stat-icon">
              <AlertTriangle size={21} />
            </div>

            <span className="stat-change positive">
              +2
            </span>
          </div>

          <strong>
            {analytics.openIssues}
          </strong>

          <b>
            Open Issues
          </b>

          <small>
            Requiring attention
          </small>
        </div>

        <div className="maintenance-stat-card purple">
          <div className="maintenance-stat-top">
            <div className="maintenance-stat-icon">
              <Wrench size={21} />
            </div>

            <span className="stat-change negative">
              -8.4%
            </span>
          </div>

          <strong>
            {analytics.inProgress}
          </strong>

          <b>
            In Progress
          </b>

          <small>
            Currently being repaired
          </small>
        </div>

        <div className="maintenance-stat-card green">
          <div className="maintenance-stat-top">
            <div className="maintenance-stat-icon">
              <CheckCircle2 size={21} />
            </div>

            <span className="stat-change positive">
              +18.6%
            </span>
          </div>

          <strong>
            {analytics.completed}
          </strong>

          <b>
            Completed
          </b>

          <small>
            This month
          </small>
        </div>

        <div className="maintenance-stat-card cyan">
          <div className="maintenance-stat-top">
            <div className="maintenance-stat-icon">
              <Clock3 size={21} />
            </div>

            <span className="stat-change negative">
              -12.4%
            </span>
          </div>

          <strong>
            {analytics.average}
          </strong>

          <b>
            Avg. Resolution
          </b>

          <small>
            Average repair time
          </small>
        </div>
      </div>

      {/* =================================================
          MAINTENANCE CARD
      ================================================= */}

      <GlassCard className="maintenance-container">
        <div className="maintenance-card-header">
          <div>
            <h2>
              Maintenance Tasks
            </h2>

            <p>
              Scheduled and active
              maintenance
            </p>
          </div>

          <div className="maintenance-live-indicator">
            <span></span>

            LIVE TASK BOARD
          </div>
        </div>

        {/* =================================================
            TOOLBAR
        ================================================= */}

        <div className="maintenance-toolbar">
          <div className="maintenance-search">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search station, issue or technician..."
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
            />
          </div>

          <select
            className="maintenance-filter"
            value={priorityFilter}
            onChange={(event) =>
              setPriorityFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Priorities
            </option>

            <option value="High">
              High
            </option>

            <option value="Medium">
              Medium
            </option>

            <option value="Low">
              Low
            </option>
          </select>

          <select
            className="maintenance-filter"
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Status
            </option>

            <option value="Pending">
              Pending
            </option>

            <option value="Scheduled">
              Scheduled
            </option>

            <option value="In Progress">
              In Progress
            </option>

            <option value="Completed">
              Completed
            </option>
          </select>

          <button
            type="button"
            className="maintenance-reset"
            onClick={
              resetFilters
            }
            title="Reset filters"
          >
            <RotateCcw size={16} />
          </button>
        </div>

        {/* =================================================
            TASK TABLE
        ================================================= */}

        <div className="maintenance-table-wrapper">
          <table className="maintenance-table">
            <thead>
              <tr>
                <th>
                  STATION / ISSUE
                </th>

                <th>
                  PRIORITY
                </th>

                <th>
                  TECHNICIAN
                </th>

                <th>
                  SCHEDULED
                </th>

                <th>
                  STATUS
                </th>

                <th></th>
              </tr>
            </thead>

            <tbody>
              {filteredTasks.map(
                (task) => (
                  <tr key={task.id}>
                    <td>
                      <div className="maintenance-station">
                        <div className="maintenance-station-icon">
                          <Zap size={17} />
                        </div>

                        <div>
                          <strong>
                            {
                              task.station
                            }
                          </strong>

                          <span>
                            {
                              task.issue
                            }
                          </span>

                          <small>
                            <MapPin
                              size={10}
                            />

                            {
                              task.location
                            }
                          </small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span
                        className={`priority-badge ${task.priority.toLowerCase()}`}
                      >
                        {
                          task.priority
                        }
                      </span>
                    </td>

                    <td>
                      <div className="technician-cell">
                        <div className="technician-avatar">
                          <UserRound
                            size={13}
                          />
                        </div>

                        <span>
                          {
                            task.technician
                          }
                        </span>
                      </div>
                    </td>

                    <td>
                      <div className="scheduled-cell">
                        <CalendarDays
                          size={13}
                        />

                        {
                          task.scheduled
                        }
                      </div>
                    </td>

                    <td>
                      <span
                        className={`maintenance-status ${task.status
                          .toLowerCase()
                          .replace(
                            " ",
                            "-"
                          )}`}
                      >
                        <span></span>

                        {
                          task.status
                        }
                      </span>
                    </td>

                    <td>
                      <div className="task-actions">
                        <button
                          type="button"
                          onClick={() =>
                            viewTask(
                              task
                            )
                          }
                          title="View task"
                        >
                          <Eye
                            size={15}
                          />
                        </button>

                        {task.status !==
                          "In Progress" &&
                          task.status !==
                            "Completed" && (
                            <button
                              type="button"
                              onClick={() =>
                                updateStatus(
                                  task.id,
                                  "In Progress"
                                )
                              }
                              title="Start task"
                            >
                              <Play
                                size={14}
                              />
                            </button>
                          )}

                        {task.status ===
                          "In Progress" && (
                          <button
                            type="button"
                            onClick={() =>
                              updateStatus(
                                task.id,
                                "Completed"
                              )
                            }
                            title="Complete task"
                          >
                            <Check
                              size={15}
                            />
                          </button>
                        )}

                        <button
                          type="button"
                          className="delete-task"
                          onClick={() =>
                            deleteTask(
                              task.id
                            )
                          }
                          title="Delete task"
                        >
                          <Trash2
                            size={14}
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>

          {filteredTasks.length ===
            0 && (
            <div className="maintenance-empty">
              <Wrench size={30} />

              <strong>
                No maintenance tasks
              </strong>

              <span>
                Try changing your
                filters or create a
                new task.
              </span>
            </div>
          )}
        </div>

        {/* =================================================
            FOOTER
        ================================================= */}

        <div className="maintenance-footer">
          <span>
            Showing{" "}
            <strong>
              {filteredTasks.length}
            </strong>{" "}
            of{" "}
            <strong>
              {tasks.length}
            </strong>{" "}
            maintenance tasks
          </span>

          <span>
            Aurora Network Operations
          </span>
        </div>
      </GlassCard>

      {/* =================================================
          CREATE TASK MODAL
      ================================================= */}

      {showCreate && (
        <div
          className="maintenance-modal-backdrop"
          onClick={() =>
            setShowCreate(false)
          }
        >
          <div
            className="maintenance-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="maintenance-modal-header">
              <div>
                <span className="eyebrow">
                  NEW TASK
                </span>

                <h2>
                  Create Maintenance
                </h2>

                <p>
                  Schedule a new
                  maintenance operation.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setShowCreate(false)
                }
              >
                <X size={19} />
              </button>
            </div>

            <form
              onSubmit={createTask}
              className="maintenance-form"
            >
              <div className="form-grid">
                <label>
                  <span>
                    Station *
                  </span>

                  <input
                    value={
                      form.station
                    }
                    onChange={(event) =>
                      setForm({
                        ...form,
                        station:
                          event.target
                            .value,
                      })
                    }
                    placeholder="e.g. Chennai EV Hub"
                  />
                </label>

                <label>
                  <span>
                    Charger
                  </span>

                  <input
                    value={
                      form.charger
                    }
                    onChange={(event) =>
                      setForm({
                        ...form,
                        charger:
                          event.target
                            .value,
                      })
                    }
                    placeholder="e.g. DC Fast Charger #04"
                  />
                </label>

                <label>
                  <span>
                    Issue *
                  </span>

                  <input
                    value={
                      form.issue
                    }
                    onChange={(event) =>
                      setForm({
                        ...form,
                        issue:
                          event.target
                            .value,
                      })
                    }
                    placeholder="e.g. Connector inspection"
                  />
                </label>

                <label>
                  <span>
                    Priority
                  </span>

                  <select
                    value={
                      form.priority
                    }
                    onChange={(event) =>
                      setForm({
                        ...form,
                        priority:
                          event.target
                            .value,
                      })
                    }
                  >
                    <option>
                      High
                    </option>

                    <option>
                      Medium
                    </option>

                    <option>
                      Low
                    </option>
                  </select>
                </label>

                <label>
                  <span>
                    Technician *
                  </span>

                  <input
                    value={
                      form.technician
                    }
                    onChange={(event) =>
                      setForm({
                        ...form,
                        technician:
                          event.target
                            .value,
                      })
                    }
                    placeholder="Technician name"
                  />
                </label>

                <label>
                  <span>
                    Scheduled *
                  </span>

                  <input
                    type="datetime-local"
                    value={
                      form.scheduled
                    }
                    onChange={(event) =>
                      setForm({
                        ...form,
                        scheduled:
                          event.target
                            .value,
                      })
                    }
                  />
                </label>

                <label className="full">
                  <span>
                    Location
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
                    placeholder="e.g. Gandhipuram, Coimbatore"
                  />
                </label>

                <label className="full">
                  <span>
                    Description
                  </span>

                  <textarea
                    rows="4"
                    value={
                      form.description
                    }
                    onChange={(event) =>
                      setForm({
                        ...form,
                        description:
                          event.target
                            .value,
                      })
                    }
                    placeholder="Describe the maintenance work..."
                  />
                </label>
              </div>

              <div className="maintenance-form-actions">
                <button
                  type="button"
                  className="glass-button"
                  onClick={() =>
                    setShowCreate(false)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  <Plus size={16} />

                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================
          DETAILS MODAL
      ================================================= */}

      {showDetails &&
        selectedTask && (
          <div
            className="maintenance-modal-backdrop"
            onClick={() =>
              setShowDetails(false)
            }
          >
            <div
              className="maintenance-details-modal"
              onClick={(event) =>
                event.stopPropagation()
              }
            >
              <div className="maintenance-modal-header">
                <div>
                  <span className="eyebrow">
                    TASK DETAILS
                  </span>

                  <h2>
                    {
                      selectedTask.station
                    }
                  </h2>

                  <p>
                    {
                      selectedTask.issue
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
                  <X size={19} />
                </button>
              </div>

              <div className="details-status-row">
                <span
                  className={`priority-badge ${selectedTask.priority.toLowerCase()}`}
                >
                  {
                    selectedTask.priority
                  } Priority
                </span>

                <span
                  className={`maintenance-status ${selectedTask.status
                    .toLowerCase()
                    .replace(
                      " ",
                      "-"
                    )}`}
                >
                  <span></span>

                  {
                    selectedTask.status
                  }
                </span>
              </div>

              <div className="details-grid">
                <div>
                  <span>
                    CHARGER
                  </span>

                  <strong>
                    {
                      selectedTask.charger
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    TECHNICIAN
                  </span>

                  <strong>
                    {
                      selectedTask.technician
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    SCHEDULED
                  </span>

                  <strong>
                    {
                      selectedTask.scheduled
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    LOCATION
                  </span>

                  <strong>
                    {
                      selectedTask.location
                    }
                  </strong>
                </div>
              </div>

              <div className="details-description">
                <span>
                  DESCRIPTION
                </span>

                <p>
                  {
                    selectedTask.description
                  }
                </p>
              </div>

              <div className="maintenance-form-actions">
                <button
                  type="button"
                  className="glass-button"
                  onClick={() =>
                    deleteTask(
                      selectedTask.id
                    )
                  }
                >
                  <Trash2
                    size={15}
                  />

                  Delete
                </button>

                {selectedTask.status ===
                  "In Progress" && (
                  <button
                    type="button"
                    className="primary-button"
                    onClick={() =>
                      updateStatus(
                        selectedTask.id,
                        "Completed"
                      )
                    }
                  >
                    <Check
                      size={16}
                    />

                    Mark Completed
                  </button>
                )}

                {selectedTask.status !==
                  "In Progress" &&
                  selectedTask.status !==
                    "Completed" && (
                    <button
                      type="button"
                      className="primary-button"
                      onClick={() =>
                        updateStatus(
                          selectedTask.id,
                          "In Progress"
                        )
                      }
                    >
                      <Play
                        size={15}
                      />

                      Start Task
                    </button>
                  )}
              </div>
            </div>
          </div>
        )}
    </div>
  );
}

export default Maintenance;