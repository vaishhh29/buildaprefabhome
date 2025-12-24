import "./page.css"
import { Link } from "react-router-dom";
import heroImg from "../contact/assets/contact.avif"
import partnerBanner from "../contact/assets/partenr.avif"

export default function ContactPage() {
  return (
    <main>
        <section className="hero-section">
      <img
        src={heroImg}
        alt="Luxury A-Frame Prefab Cottage"
        className="hero-image"
      />

      <div className="hero-overlay">
        <div className="hero-content">
          <h1>
            Luxury A-Frame <br /> Prefab Cottages
          </h1>

          <p>
            Wood-look elegance with steel strength — designed for resorts,
            farmhouses & modern living.
          </p>

          <div className="hero-buttons">
            <a href="#designs" className="hero-btn primary">
              View Designs
            </a>
            <a href="#contact" className="hero-btn secondary">
              Get a Quote
            </a>
          </div>
        </div>
      </div>
    </section>
     <section className="contact-section">
      {/* HEADER */}
      <div className="contact-header">
        <h1>contact us</h1>
      </div>

      {/* FORM */}
      <form className="contact-form">
        <div className="contact-row">
          <div className="contact-field">
            <label>First name *</label>
            <input type="text" placeholder="Enter your first name" />
          </div>

          <div className="contact-field">
            <label>Last name *</label>
            <input type="text" placeholder="Enter your last name" />
          </div>
        </div>

        <div className="contact-row">
          <div className="contact-field">
            <label>Phone *</label>
            <input type="tel" placeholder="Enter your phone number" />
          </div>

          <div className="contact-field">
            <label>Email *</label>
            <input type="email" placeholder="Enter your email" />
          </div>
        </div>

        <div className="contact-field full-width">
          <label>City, State *</label>
          <input type="text" placeholder="Kindly enter your city & state" />
        </div>

        <div className="contact-field full-width">
          <label>Write a message *</label>
          <textarea placeholder="Kindly tell us more about your requirements" />
        </div>

        <button type="submit" className="contact-submit">
          Submit
        </button>
      </form>
    </section>
      <section className="contact-info-section">

  <a href="#contact-form" className="contact-main-link">
    Like to discuss more ? Tell us your requirements →
  </a>

  <p className="contact-subtext">
    We do projects all over the country, contact us today for more information
  </p>

  <div className="contact-block">
    <h4>Registered & Head Office:</h4>
    <p>
      A-7/98 South Side GT Road Industrial Area, Ghaziabad 201009, UP
    </p>
    <p>
      Location:
      <a href="https://maps.app.goo.gl/adiFdofHsoVrfxD1C9" target="_blank" rel="noreferrer">
        maps.app.goo.gl/adiFdofHsoVrfxD1C9
      </a>
    </p>
  </div>

  <div className="contact-block">
    <h4>Prefab Modular Manufacturing Units:</h4>
    <p>
      A-7/70,71,100 South Side GT Road Industrial Area, Ghaziabad 201009, UP
    </p>
    <p>
      Location:
      <a href="https://maps.app.goo.gl/z4QGtN54GNNoDqVB6" target="_blank" rel="noreferrer">
        maps.app.goo.gl/z4QGtN54GNNoDqVB6
      </a>
    </p>
  </div>

  <div className="contact-block">
    <h4>Furniture Manufacturing Units:</h4>
    <p>
      A-7/97,98,99 South Side GT Road Industrial Area, Ghaziabad 201009, UP
    </p>
    <p>
      Location:
      <a href="https://maps.app.goo.gl/adiFdofHsoVrfxD1C9" target="_blank" rel="noreferrer">
        maps.app.goo.gl/adiFdofHsoVrfxD1C9
      </a>
    </p>
  </div>

  <p className="contact-line">
    Call / Whatsapp:
    <a href="tel:+918448440556"> +91 84484 40556</a>
    &nbsp;|&nbsp;
    Email:
    <a href="mailto:info@loomcrafts.com"> info@loomcrafts.com</a>
  </p>

  <div className="b2b-section">
    <h4>B2B / Architects / Designers / Projects:</h4>
    <p>
      Mr Rahul Jindal:
      <a href="tel:+919871122239"> +91 98711 22239</a> |
      <a href="mailto:rahul@loomcrafts.com"> rahul@loomcrafts.com</a>
    </p>
    <p>
      Ms Parul Jindal:
      <a href="tel:+919920386064"> +91 99203 86064</a> |
      <a href="mailto:parul@loomcrafts.com"> parul@loomcrafts.com</a>
    </p>
  </div>

  <div className="contact-socials">
    <a className="social insta">📷</a>
    <a className="social fb">f</a>
    <a className="social linkedin">in</a>
    <a className="social youtube">▶</a>
  </div>

  <p className="project-cities">
    Projects done in
    <span> Bangalore</span>,
    <span> Chennai</span>,
    <span> Mumbai</span>,
    <span> Delhi NCR</span>,
    <span> Pune</span>,
    <span> Goa</span>,
    <span> Jaipur</span>,
    <span> Hyderabad</span>
  </p>

</section>
<section className="partner-section">
  
  {/* Top black bar */}
  <div className="partner-header">
    Partner with us
  </div>

  {/* Clickable banner */}
  <Link to="/partner-with-us" className="partner-banner">
    <img
      src={partnerBanner}
      alt="Become a City Franchise Partner"
      className="partner-banner-img"
    />
  </Link>

</section>
<section className="partner-text-section">
  <div className="partner-text-wrapper">

    <h2 className="partner-text-title">
      Partner with Loom Crafts – Redefining the Future of Living
    </h2>

    <p className="partner-text-description">
      At Loom Crafts, we are transforming the way India builds with our innovative
      modular prefab homes and cottages, trusted by leading hospitality brands and
      resort developers nationwide. As demand for sustainable, stylish, and rapidly
      deployable structures grows, we are expanding our footprint and inviting
      passionate entrepreneurs, businesses, and real estate professionals to become
      our franchise partners. With 19+ years of industry expertise, robust backend
      support, and a powerful brand name, Loom Crafts offers you a turnkey opportunity
      to build a profitable future in one of India’s fastest-growing sectors. Join us
      today and be the face of modular innovation in your region.
    </p>

  </div>
</section>

    </main>
  )
}
