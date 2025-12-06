import { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import "./Layout.css";

const Layout = () => {
  const [firstVisit, setFirstVisit] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // First visit animation logic
    const visited = localStorage.getItem("visited");
    if (!visited) {
      setFirstVisit(true);
      localStorage.setItem("visited", "true");
      const timer = setTimeout(() => setFirstVisit(false), 3000);
      return () => clearTimeout(timer); // cleanup timer
    }

    // Scroll detection
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    // Cleanup
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="layout-shell">
      <nav
        className={`nav-bar ${firstVisit ? "first-visit" : ""} ${
          scrolled ? "scrolled" : ""
        }`}
      >
        <div className="nav-left">
          <Link to="/">HOME</Link>
          <Link to="/section2">EYE beauty</Link>
        </div>

        <div className="nav-center">
          <span className="brand">AZUNYAN TABRIK</span>
        </div>

        <div className="nav-right">
          <Link to="/section3">HEARt</Link>
          <Link to="/section4">PROFILE</Link>
        </div>
      </nav>

      <main className="content">
        {/* The Outlet renders child routes */}
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
