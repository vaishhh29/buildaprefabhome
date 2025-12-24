import { Link } from "react-router-dom";

export default function MobileMenu({ close }: { close: () => void }) {
  return (
    <>
      {/* Overlay */}
      <div className="mobile-overlay" onClick={close} />

      {/* Menu */}
      <div className="mobile-menu">
        <div className="mobile-close" onClick={close}>✕</div>

        <Link to="/" onClick={close}>Home</Link>
        <Link to="/about" onClick={close}>About Us</Link>
        <Link to="/designs" onClick={close}>Designs</Link>
        <Link to="/projects" onClick={close}>Projects</Link>
        <Link to="/download-catalog" onClick={close}>Download Catalog</Link>
        <Link to="/partner-with-us" onClick={close}>Partner with Us</Link>
        <Link to="/contact" onClick={close}>Contact Us</Link>
        <Link to="/blogs" onClick={close}>Blogs</Link>
      </div>
    </>
  );
}
