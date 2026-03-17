import { Link, useLocation } from "react-router-dom";

const navItems = [
  { to: "/", label: "Weather", icon: "🌤️" },
  { to: "/cities", label: "Cities", icon: "🏙️" },
  { to: "/map", label: "Map", icon: "🗺️" },
  { to: "/settings", label: "Settings", icon: "⚙️" },
];

function OffcanvasMenu() {
  const location = useLocation();

  const closeOffcanvas = () => {
    import("bootstrap").then((bootstrap) => {
      const el = document.getElementById("sidebarMenu");
      const instance = bootstrap.Offcanvas.getOrCreateInstance(el);
      instance.hide();
      document.querySelectorAll(".offcanvas-backdrop").forEach((el) => el.remove());
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    });
  };

  return (
    <div
      className="offcanvas offcanvas-start"
      tabIndex={-1}
      id="sidebarMenu"
      style={{
        background: "#080f1e",
        borderRight: "1px solid rgba(255,255,255,0.07)",
        width: "260px",
      }}
    >
      {/* Header */}
      <div
        className="offcanvas-header"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "20px 20px 16px" }}
      >
        <div className="d-flex align-items-center" style={{ gap: "10px" }}>
          <span style={{ fontSize: "20px" }}>🌍</span>
          <span style={{ fontWeight: 700, fontSize: "1rem", color: "#f0f9ff", letterSpacing: "-0.3px" }}>
            WeatherApp
          </span>
        </div>
        <button
          className="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
          style={{ filter: "invert(1)", opacity: 0.4 }}
        />
      </div>

      {/* Body */}
      <div className="offcanvas-body d-flex flex-column" style={{ padding: "16px" }}>
        <nav className="d-flex flex-column flex-grow-1" style={{ gap: "4px" }}>
          {navItems.map(({ to, label, icon }) => {
            const isActive = location.pathname === to || (to === "/" && location.pathname === "/weather");
            return (
              <Link
                key={to}
                to={to}
                onClick={closeOffcanvas}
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
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "12px", paddingLeft: "8px" }}>
          <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.18)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            v1.0.0
          </span>
        </div>
      </div>
    </div>
  );
}

export default OffcanvasMenu;