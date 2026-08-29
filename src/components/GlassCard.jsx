import React from "react";

function GlassCard({
  children,
  className = "",
  title,
  subtitle,
  action,
  glow = false,
}) {
  return (
    <section
      className={`glass-card ${glow ? "glass-card-glow" : ""} ${className}`}
    >
      {(title || subtitle || action) && (
        <div className="glass-card-header">
          <div>
            {title && <h3>{title}</h3>}
            {subtitle && <p>{subtitle}</p>}
          </div>

          {action && <div className="card-action">{action}</div>}
        </div>
      )}

      <div className="glass-card-body">{children}</div>
    </section>
  );
}

export default GlassCard;