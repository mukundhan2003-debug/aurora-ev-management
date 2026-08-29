import React from "react";

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendType = "positive",
  accent = "cyan",
}) {
  return (
    <div className={`stat-card stat-${accent}`}>
      <div className="stat-card-top">
        <div className="stat-icon">
          <Icon size={22} strokeWidth={2} />
        </div>

        {trend && (
          <span className={`stat-trend ${trendType}`}>
            {trend}
          </span>
        )}
      </div>

      <div className="stat-value">{value}</div>

      <div className="stat-title">{title}</div>

      {subtitle && <div className="stat-subtitle">{subtitle}</div>}
    </div>
  );
}

export default StatCard;