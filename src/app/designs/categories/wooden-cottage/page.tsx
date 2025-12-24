

import "./page.css";
import wooden from "../wooden-cottage/assets/wooden.avif";
import wooden1 from "../wooden-cottage/assets/wood1.jpg";
import wooden2 from "../wooden-cottage/assets/wood2.jpg";
import wooden3 from "../wooden-cottage/assets/wood3.jpg";
import wooden4 from "../wooden-cottage/assets/wood4.jpg";
import wooden5 from "../wooden-cottage/assets/wood5.jpg";
import wooden6 from "../wooden-cottage/assets/wood6.jpg";
import wooden7 from "../wooden-cottage/assets/wood7.jpg";
import wooden8 from "../wooden-cottage/assets/wood8.jpg";
import wooden9 from "../wooden-cottage/assets/wood9.jpg";

   
export default function WoodenCottagePage() {
  return (
    <main>
      {/* HERO IMAGE SECTION */}
      <section className="hero-image-section">
        <img
          src={wooden}
          alt="Prefab Cottages"
          className="hero-image"
        />

      </section>
      <section className="wooden-stats-bar">
  <h2 className="wooden-stats-heading">
    Wooden Homes & Cottages (Wood Look, Steel Strength)
  </h2>

  <div className="wooden-stats-grid">
    <div className="wooden-stat">
      <h3>600+</h3>
      <p>homes & cottages delivered</p>
    </div>

    <div className="wooden-stat">
      <h3>3,00,000+</h3>
      <p>Sq Ft manufactured & assembled</p>
    </div>

    <div className="wooden-stat">
      <h3>50+</h3>
      <p>cities in India covered</p>
    </div>
  </div>
</section>
<section className="callback-section">
  <h2 className="callback-title">Request a call back!</h2>

  <form className="callback-form">
    <div className="callback-grid">
      <div className="form-group">
        <label>Full Name *</label>
        <input type="text" placeholder="Enter your first name" />
      </div>

      <div className="form-group">
        <label>Email *</label>
        <input type="email" placeholder="Enter your email" />
      </div>

      <div className="form-group">
        <label>Phone *</label>
        <input type="tel" placeholder="Enter your phone number" />
      </div>

      <div className="form-group">
        <label>City *</label>
        <input type="text" placeholder="Enter your city" />
      </div>
    </div>

    <div className="checkbox-row">
      <input type="checkbox" checked readOnly />
      <span>Yes, contact me as per my details mentioned above *</span>
    </div>

    <button type="submit" className="submit-btn">
      Submit
    </button>
  </form>

  <p className="callback-info">
    We do projects all over the country, contact us today for more information
  </p>

  <p className="callback-contact">
    Call / Whatsapp: <a href="tel:+918448440556">+918448440556</a> |
    Email: <a href="mailto:info@loomcrafts.com">info@loomcrafts.com</a>
  </p>
</section>
<section className="wooden-content-section">
  <div className="wooden-content-wrapper">
    <h2 className="wooden-main-title">
      Love the warmth of wood? Get the cabin/chalet aesthetic with a Light Gauge
      Steel (LGSF) structure that’s termite-proof, weather-ready and fast to
      install.
    </h2>

    <h3 className="wooden-subtitle">
      Why clients say “wooden cottage” and choose Loom Crafts
    </h3>

    <p className="wooden-description">
      Most people search for wooden homes to get the warm, natural look. We
      deliver that aesthetic with a steel structure inside and wood-look
      claddings outside (thermowood/composite/cement-fiber textures). You enjoy
      the vibe of a wooden cabin—with lower maintenance, better durability and
      faster timelines.
    </p>

    <h4 className="wooden-key-title">Key advantages vs solid timber:</h4>

    <ul className="wooden-advantages">
      <li>Termite & borer resistant (LGSF frame + treated claddings)</li>
      <li>Better performance in humidity, heat, coastal & hill climates</li>
      <li>Engineered for wind (up to 180 km/h) and seismic loads</li>
      <li>Clean, quick installation; minimal disruption on site</li>
    </ul>

    <h4 className="wooden-key-title">See designs:</h4>

    <ul className="wooden-links">
      <li>
        1 BHK wooden-look cottages →{" "}
        <a
          href="/designs/categories/1bhk"
          target="_blank"
          rel="noreferrer"
        >
          View
        </a>
      </li>
      <li>
        2 BHK wooden-look cottages →{" "}
        <a
          href="/designs/categories/2bhk"
          target="_blank"
          rel="noreferrer"
        >
          View
        </a>
      </li>
      <li>
        3 & 4 BHK wooden-look cottages →{" "}
        <a
          href="/designs/categories/3-4bhk"
          target="_blank"
          rel="noreferrer"
        >
          View
        </a>
      </li>
    </ul>
  </div>
</section>
<section className="pricing-section">
  <div className="pricing-wrapper">
    <h2 className="pricing-title">Prices & what’s included</h2>

    <p className="pricing-intro">
      Looking for wooden house price in India? See model-wise ‘starting from’
      rates and <a href="#">download our catalog</a> for specs.
    </p>

    <h4 className="pricing-subtitle">
      Starting ranges (ex-GST; foundation/transport/crane are site-specific):
    </h4>

    <ul className="pricing-list">
      <li>1 BHK: ₹11.85L – ₹28.15L</li>
      <li>2 BHK: ₹23.50L – ₹47.30L</li>
      <li>3 &amp; 4 BHK: ₹41.60L – ₹65.40L</li>
    </ul>

    <p className="pricing-text">
      <strong>Included in base:</strong> LGSF structure, insulated wall/roof
      envelope, exterior cladding and roofing, doors/windows, internal walling,
      basic electricals, branded sanitary fittings.
    </p>

    <p className="pricing-text">
      <strong>Typically excluded:</strong> civil foundation, site leveling,
      local approvals, external utility connections, transport & crane charges,
      GST.
    </p>

    <h4 className="pricing-subtitle">
      Explore models with exact “starting from” prices:
    </h4>

    <div className="pricing-links">
      <p>
        1 BHK →{" "}
        <a
          href="/designs/categories/1bhk"
          target="_blank"
          rel="noreferrer"
        >
          View
        </a>
      </p>
      <p>
        2 BHK →{" "}
        <a
          href="/designs/categories/2bhk"
          target="_blank"
          rel="noreferrer"
        >
          View
        </a>
      </p>
      <p>
        3–4 BHK →{" "}
        <a
          href="/designs/categories/3-4bhk"
          target="_blank"
          rel="noreferrer"
        >
          View
        </a>
      </p>
    </div>
  </div>
</section>
<section className="cladding-section">
  <div className="cladding-wrapper">
    <h2 className="cladding-title">
      Wood-look cladding options (pick your vibe)
    </h2>

    <ul className="cladding-list">
      <li>
        Thermowood (real, treated timber; warm grain; periodic maintenance)
      </li>
      <li>
        Composite / WPC (wood feel, low maintenance; uniform tone)
      </li>
      <li>
        Cement-fiber planks (wood texture, paintable; very durable)
      </li>
      <li>
        Accent timbers (soffits, pergolas, façades; species per region)
      </li>
    </ul>

    <p className="cladding-note">
      We’ll recommend the best option for your climate
      (coastal/hills/plains), exposure (sun/rain), and maintenance preference.
    </p>
  </div>
</section>
<section className="wooden-gallery-section">
  <div className="wooden-gallery-grid">
    <img src={wooden1} alt="Wooden cottage 1" />
    <img src={wooden2} alt="Wooden cottage 2" />
    <img src={wooden3} alt="Wooden cottage 3" />
    <img src={wooden4} alt="Wooden cottage 4" />
    <img src={wooden5} alt="Wooden cottage 5" />
    <img src={wooden6} alt="Wooden cottage 6" />
    <img src={wooden7} alt="Wooden cottage 7" />
    <img src={wooden8} alt="Wooden cottage 8" />
    <img src={wooden9} alt="Wooden cottage 9" />
  </div>
</section>
<section className="wooden-faq-section">
  <div className="wooden-faq-container">
    <h2 className="wooden-faq-heading">
      FAQs — Wooden look, real performance
    </h2>

    <div className="wooden-faq-item">
      <p className="faq-q">
        Q. Are these “wooden cottages” made from real wood?
      </p>
      <p className="faq-a">
        A. Structurally, no—we use LGSF for strength and longevity. The
        “wooden” look comes from claddings
        (thermowood/composite/cement-fiber).
      </p>
    </div>

    <div className="wooden-faq-item">
      <p className="faq-q">
        Q. Will it look and feel like a wooden cabin?
      </p>
      <p className="faq-a">
        A. Yes. We combine wood-tone façades, soffits and interiors to
        create the chalet/cabin vibe—without timber’s upkeep headaches.
      </p>
    </div>

    <div className="wooden-faq-item">
      <p className="faq-q">
        Q. Are they termite and weather resistant?
      </p>
      <p className="faq-a">
        A. Yes. Steel frame + treated or durable cladding + moisture
        management details = termite-proof and weather-ready for Indian
        climates.
      </p>
    </div>

    <div className="wooden-faq-item">
      <p className="faq-q">
        Q. Can I choose true timber outside?
      </p>
      <p className="faq-a">
        A. Yes; we specify treated species and correct detailing. Many
        clients prefer wood-look for lower maintenance.
      </p>
    </div>

    <div className="wooden-faq-item">
      <p className="faq-q">
        Q. What’s the price of a wooden-look prefab cottage?
      </p>
      <p className="faq-a">
        A. From ₹11.85L (1 BHK), ₹23.50L (2 BHK), ₹41.60L (3 BHK)—ex-GST;
        foundation, transport & crane are location-specific.
      </p>
    </div>

    <div className="wooden-faq-item">
      <p className="faq-q">
        Q. How long will it take?
      </p>
      <p className="faq-a">
        A. Typically ~60–75 days in factory + ~2–4 weeks on site after
        foundation is ready.
      </p>
    </div>
  </div>
</section>
<section className="how-it-works-section">
  <div className="how-it-works-container">
    <h2 className="how-it-works-heading">
      How it works (fast, clean, predictable)
    </h2>

    <ol className="how-it-works-list">
      <li>
        <strong>Discover:</strong> share location pin, plot dimensions,
        preferred model(s)
      </li>
      <li>
        <strong>Design & BOQ:</strong> we tailor layouts, cladding,
        finishes; send a transparent quote
      </li>
      <li>
        <strong>Factory production:</strong> typically ~60–75 days
      </li>
      <li>
        <strong>Installation:</strong> ~2–4 weeks on prepared foundation
      </li>
      <li>
        <strong>Handover:</strong> snag-free, clean site, ready to furnish
      </li>
    </ol>

    <p className="how-it-works-link">
      See real projects:&nbsp;
      <a
        href="/projects"
        target="_blank"
        rel="noopener noreferrer"
      >
        View
      </a>
    </p>
  </div>
</section>



    </main>
  );
}
