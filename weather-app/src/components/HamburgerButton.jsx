function HamburgerButton() {
  return (
    <div className="d-flex d-lg-none align-items-center" style={{ gap: "12px", padding: "8px 4px" }}>
      <button
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target="#sidebarMenu"
        aria-controls="sidebarMenu"
        aria-label="Toggle Navigation"
        style={{
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: "10px",
          color: "#f0f9ff",
          fontSize: "1.1rem",
          width: "40px",
          height: "40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          lineHeight: 1,
        }}
      >
        ☰
      </button>
      <span style={{ fontWeight: 700, fontSize: "1rem", color: "#f0f9ff", letterSpacing: "-0.3px" }}>
        🌍 WeatherApp
      </span>
    </div>
  );
}

export default HamburgerButton;