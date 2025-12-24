import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        {/* CENTER LINKS */}
        <nav className="footer-nav">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/designs">Designs</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/download-catalog">Download Catalog</Link>
          <Link to="/partner-with-us">Partner with us</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/blogs">Blogs</Link>
        </nav>

      
      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        © 2025 Loom Crafts Furniture India Pvt Ltd, India · info@loomcrafts.com
      </div>
    </footer>
  );
}
