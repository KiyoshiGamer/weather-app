import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./css/App.css";
import Weather from "./pages/Weather";
import Navigation from "./components/Navigation";
import Cities from "./pages/Cities";
import Map from "./pages/Map";
import Settings from "./pages/Settings";
import HamburgerButton from "./components/HamburgerButton";
import OffcanvasMenu from "./components/OffcanvasMenu";
import { SkeletonTheme } from "react-loading-skeleton";

function App() {
  return (
    <SkeletonTheme baseColor="#1e3a5f" highlightColor="#38bdf8">
      <BrowserRouter>
      {/*
        This is the ONE place that sets the background and controls scroll.
        - `min-h-screen` equivalent via minHeight 100vh so short pages still fill
        - overflow is left to default (auto) so long pages scroll normally
        - NO other page/component should set minHeight:100vh or a background color
      */}
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(160deg, #0b1120 0%, #0f2344 60%, #0b1120 100%)",
          backgroundAttachment: "fixed",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", flex: 1 }}>

          {/* Sidebar — large screens only */}
          <div className="d-none d-lg-block" style={{ width: "220px", flexShrink: 0 }}>
            <Navigation />
          </div>

          {/* Main content — scrolls naturally with the page */}
          <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>

            {/* Hamburger — small screens only */}
            <div className="d-lg-none p-2">
              <HamburgerButton />
            </div>

            <Routes>
              <Route path="/" element={<Weather />} />
              <Route path="/weather" element={<Weather />} />
              <Route path="/cities" element={<Cities />} />
              <Route path="/map" element={<Map />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>

          </div>
        </div>
      </div>

      {/* Offcanvas rendered at root level — outside the scroll container */}
      <OffcanvasMenu />
    </BrowserRouter>
    </SkeletonTheme>
  );
}

export default App;