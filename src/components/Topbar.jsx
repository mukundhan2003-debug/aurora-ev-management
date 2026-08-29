import React from "react";

import {
  Search,
  Bell,
  Command,
  CircleHelp,
  Wifi,
  ChevronDown,
} from "lucide-react";

function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="breadcrumb">
          <span className="breadcrumb-muted">Aurora</span>
          <span>/</span>
          <strong>EV Network</strong>
        </div>
      </div>

      <div className="topbar-center">
        <div className="search-box">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search stations, vehicles, transactions..."
          />

          <div className="search-shortcut">
            <Command size={12} />
            <span>K</span>
          </div>
        </div>
      </div>

      <div className="topbar-right">
        <div className="network-status">
          <span className="status-dot"></span>
          <Wifi size={15} />
          <span>Connected</span>
        </div>

        <button className="topbar-icon-button">
          <CircleHelp size={19} />
        </button>

        <button className="topbar-icon-button notification-button">
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <div className="topbar-profile">
          <div className="profile-avatar">A</div>

          <div className="profile-text">
            <strong>Admin</strong>
            <span>Administrator</span>
          </div>

          <ChevronDown size={15} />
        </div>
      </div>
    </header>
  );
}

export default Topbar;