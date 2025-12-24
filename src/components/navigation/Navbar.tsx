import { Link } from "react-router-dom";
import { useState } from "react";
import Dropdown from "./Dropdown";
import NavItem from "./NavItem";
import MobileMenu from "./MobileMenu";
// import logo from "../../assets/loomcraft.avif";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="navbar new-navbar">
      {/* TOP LOGO */}
      <div className="navbar-top">
        {/* <Link to="/" className="nav-logo">
          <img src={logo} alt="Pre Fab Home Logo" className="logo-image" />
        </Link> */}
         <h1>Pre Fab Home</h1>
        {/* HAMBURGER (MOBILE ONLY) */}
        <div
          className="hamburger mobile-only"
          onClick={() => setMobileOpen(true)}
        >
          ☰
        </div>
      </div>

      {/* DESKTOP MENU */}
      <nav className="navbar-bottom desktop-only">
        <NavItem to="/" label="Home" />
        <NavItem to="/about" label="About Us" />

        <div className="nav-dropdown">
          <span>Designs</span>
          <Dropdown />
        </div>

        <NavItem to="/projects" label="Projects" />
        <NavItem to="/download-catalog" label="Download Catalog" />
        <NavItem to="/partner-with-us" label="Partner with us" />
        <NavItem to="/contact" label="Contact Us" />
        <NavItem to="/blogs" label="Blogs" />
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && <MobileMenu close={() => setMobileOpen(false)} />}
    </header>
  );
}
