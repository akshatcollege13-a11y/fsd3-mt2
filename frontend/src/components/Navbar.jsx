import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Building2,
  ClipboardList,
  LayoutDashboard,
  Menu,
  PlusCircle,
  X
} from "lucide-react";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/submit", label: "Submit Complaint", icon: PlusCircle },
  { to: "/complaints", label: "All Complaints", icon: ClipboardList }
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      {/* Mobile Top Header */}
      <header className="mobile-header">
        <div className="mobile-brand">
          <span className="brand-icon-sm">
            <Building2 size={18} />
          </span>
          <span className="mobile-brand-text">Campus Complaint Portal</span>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {/* Overlay for mobile sidebar */}
      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Building2 size={24} />
          </div>
          <div>
            <h1 className="brand-title">CampusCare</h1>
            <p className="brand-subtitle">Facility Management</p>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <p className="nav-section-label">Menu</p>
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={closeMenu}
              className={({ isActive }) =>
                `nav-link ${isActive ? "nav-link-active" : ""}`
              }
            >
              <Icon size={18} className="nav-icon" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer-card">
          <p className="sidebar-card-title">Need Facility Support?</p>
          <p className="sidebar-card-text">
            Report classroom, lab, Wi-Fi, or electrical issues directly to campus
            administration.
          </p>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
