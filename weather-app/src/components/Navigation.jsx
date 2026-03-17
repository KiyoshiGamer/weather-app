import { Link, useLocation } from "react-router-dom";

const navItems = [
  { to: "/", label: "Weather", icon: "🌤️" },
  { to: "/cities", label: "Cities", icon: "🏙️" },
  { to: "/map", label: "Map", icon: "🗺️" },
  { to: "/settings", label: "Settings", icon: "⚙️" },
];

function Navigation() {
  const location = useLocation();

  return (
    <div
      className="d-flex flex-column"
      style={{
        width: "220px",
        minHeight: "100vh",
        background: "rgba(8, 15, 30, 0.85)",
        borderRight: "1px solid rgba(255,255,255,0.07)",
        padding: "28px 16px",
      }}
    >
      {/* Brand */}
      <div className="mb-5 px-2">
        <div className="d-flex align-items-center" style={{ gap: "10px" }}>
          <span style={{ fontSize: "20px" }}>🌍</span>
          <span style={{ fontSize: "1rem", fontWeight: 700, color: "#f0f9ff", letterSpacing: "-0.3px" }}>
            WeatherApp
          </span>
        </div>
      </div>

      {/* Nav items */}
      <nav className="d-flex flex-column flex-grow-1" style={{ gap: "4px" }}>
        {navItems.map(({ to, label, icon }) => {
          const isActive = location.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className="d-flex align-items-center text-decoration-none"
              style={{
                gap: "12px",
                padding: "10px 14px",
                borderRadius: "12px",
                fontSize: "0.88rem",
                fontWeight: isActive ? 600 : 400,
                color: isActive ? "#38bdf8" : "#64748b",
                background: isActive ? "rgba(56,189,248,0.1)" : "transparent",
                borderLeft: isActive ? "3px solid #38bdf8" : "3px solid transparent",
                transition: "all 0.15s ease",
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = "#cbd5e1";
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = "#64748b";
                  e.currentTarget.style.background = "transparent";
                }
              }}
            >
              <span style={{ fontSize: "16px", lineHeight: 1 }}>{icon}</span>
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-2 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.18)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          v1.0.0
        </span>
      </div>
    </div>
  );
}

export default Navigation;