import "../1bhk/1bhk.css"
import { Link } from "react-router-dom";
import Onebhk from "../1bhk/assets/1bhk-prefab-hero.jpg"
import aframe from "../1bhk/assets/a-frame-1bhk.jpg"
import aframe2 from "../1bhk/assets/a-frame-design-2.jpg"
import barn from "../1bhk/assets/barnhouse.jpg"
import cabanaA from "../1bhk/assets/cabanaA.jpg"
import cabanaB from "../1bhk/assets/cabanaB.jpg"
import alpi from "../1bhk/assets/alpinevilla-1bhk.jpg"
import concept from "../1bhk/assets/conceptHome.jpg"
import modalpin from "../1bhk/assets/modalpin.jpg"
import saltbox from "../1bhk/assets/saltbox.jpg"


export default function OneBHKPage() {
  return (
    <main>
<section className="hero-section">
  <img
    src={Onebhk}
    alt="1BHK Prefab Modular Homes & Cottages"
    className="hero-img"
  />

  <div className="hero-content">
    <p className="hero-breadcrumb">
      Home › Designs › 1 BHK Prefab Modular Homes & Cottages
    </p>

    <h1 className="hero-title">
      1BHK Prefab Modular<br />
      Homes & Cottages
    </h1>
  </div>
</section>

<section className="bhk-content-section">
  <div className="bhk-content-container">
    <p>
      At Loom Crafts Prefab Modular Homes & Cottages, our 1 BHK prefab houses are the perfect balance of comfort,
      affordability, and quick construction, making them a popular choice for farmhouses, second homes, resorts,
      hotels, and boutique home stays across India. We offer a wide variety of 1 bedroom modular homes and cottages,
      including the iconic A-Frame 1BHK, the compact yet stylish ModAlpine 1BHK (starting from just ₹11.85 lakh),
      the modern AlpineVilla 1BHK, the trendy SaltBox 1BHK, the rustic BarnHouse 1BHK, and our premium Cabana A & B
      1BHK cottages that go up to ₹28.15 lakh. Each of these factory-made modular homes is fully customisable,
      built with light gauge steel framing, rockwool insulation, cement fiber cladding, waterproofing membranes,
      branded bathroom fittings, and high-quality electrical, ensuring a 20-year warranty and over 50 years of
      design life. With production times of just 60 days, you can enjoy your ready-to-move 1 bedroom prefab villa
      without the delays and hassles of traditional construction.
    </p>

    <p>
      Our 1 BHK prefabricated homes are ideal for diverse applications — from a weekend getaway home near Delhi NCR,
      Gurgaon, or Noida, to a luxury eco-cottage in Goa, Kerala, or Coorg, a rental villa in Lonavala or Pune, a
      holiday home in Shimla or Manali, or a resort cabin in Rishikesh, Jaipur, Dehradun, Guwahati, Raipur,
      Bhubaneswar, or Kolkata. Designed for all terrains and climates, our 1 BHK modular houses are not only quick
      to install but also eco-friendly, energy-efficient, low-maintenance, and fully customisable to match your
      land and lifestyle. Whether you are searching for a readymade 1 BHK home in India, small prefab cottages for
      resorts, 1 BHK modular farmhouse for second homes, or a prefabricated villa for investment purposes, Loom
      Crafts offers you the widest range of affordable to premium 1 BHK prefab homes with unmatched quality and
      nationwide delivery.
    </p>
  </div>
</section>
<section className="bhk-price-section">
  <div className="bhk-price-container">
<ul className="bhk-price-list">
  <li>
    <strong>Range:</strong> ₹11.85 lakh – ₹28.15 lakh (starting)
  </li>

  <li>
    <strong>Popular models & prices (starting):</strong>

    <ul className="bhk-model-list">
      <li><span className="model-name">ModAlpine 1BHK</span> — ₹11,85,000</li>
      <li><span className="model-name">BarnHouse 1BHK</span> — ₹18,72,000</li>
      <li><span className="model-name">AlpineVilla 1BHK</span> — ₹19,49,000</li>
      <li><span className="model-name">Concept Home 1BHK</span> — ₹21,34,000</li>
      <li><span className="model-name">SaltBox 1BHK</span> — ₹21,35,000</li>
      <li><span className="model-name">A-Frame 1BHK (Design 2)</span> — ₹23,70,000</li>
      <li><span className="model-name">A-Frame 1BHK</span> — ₹24,45,000</li>
      <li><span className="model-name">Cabana B 1BHK</span> — ₹25,00,000</li>
      <li><span className="model-name">Cabana A 1BHK</span> — ₹28,15,000</li>
    </ul>
  </li>
</ul>


    <p className="bhk-explore">
      Explore all 1 BHK options:{" "}
      <span>1 BHK Prefab Modular Homes & Cottages</span> 👍
    </p>
  </div>
</section>
      {/* ===== SECTION 1 ===== */}
      <section className="bhk-designs">
        <div className="bhk-designs-header">1 BHK designs</div>

        <div className="bhk-designs-row">
          <Link to="a-frame-1bhk" className="bhk-card-link">
            <div className="bhk-card">
              <img src={aframe} alt="A-Frame 1 BHK" />
              <div className="bhk-card-info">
                <h4>A-Frame 1 BHK prefab cottage by Loom Crafts</h4>
                <span>Starting from ₹24,45,000</span>
              </div>
            </div>
          </Link>

          <Link to="/designs/a-frame-1bhk-design-2" className="bhk-card-link">
            <div className="bhk-card">
              <img src={aframe2} alt="A-Frame Design 2" />
              <div className="bhk-card-info">
                <h4>A-Frame 1 BHK design 2 prefab cottage by Loom Crafts</h4>
                <span>Starting from ₹23,70,000</span>
              </div>
            </div>
          </Link>

          <Link to="/designs/alpinevilla-1bhk" className="bhk-card-link">
            <div className="bhk-card">
              <img src={alpi} alt="Alpinevilla 1 BHK" />
              <div className="bhk-card-info">
                <h4>Alpinevilla 1 BHK prefab cottage by Loom Crafts</h4>
                <span>Starting from ₹19,49,000</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ===== SECTION 2 ===== */}
      <section className="bhk-designs">
        <div className="bhk-designs-row">
          <Link to="/designs/barnhouse-1bhk" className="bhk-card-link">
            <div className="bhk-card dark">
              <img src={barn} alt="BarnHouse 1 BHK" />
              <div className="bhk-card-info">
                <h4>BarnHouse 1 BHK prefab cottage by Loom Crafts</h4>
                <span>Starting from ₹18,72,000</span>
              </div>
            </div>
          </Link>

          <Link to="/designs/cabana-a-1bhk" className="bhk-card-link">
            <div className="bhk-card">
              <img src={cabanaA} alt="Cabana A 1 BHK" />
              <div className="bhk-card-info">
                <h4>Cabana 'A' 1 BHK prefab cottage by Loom Crafts</h4>
                <span>Starting from ₹28,15,000</span>
              </div>
            </div>
          </Link>

          <Link to="/designs/cabana-b-1bhk" className="bhk-card-link">
            <div className="bhk-card">
              <img src={cabanaB} alt="Cabana B 1 BHK" />
              <div className="bhk-card-info">
                <h4>Cabana 'B' 1 BHK prefab cottage by Loom Crafts</h4>
                <span>Starting from ₹25,00,000</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ===== SECTION 3 ===== */}
      <section className="bhk-designs">
        <div className="bhk-designs-row">
          <Link to="/designs/concept-home-1bhk" className="bhk-card-link">
            <div className="bhk-card">
              <img src={concept} alt="Concept Home 1 BHK" />
              <div className="bhk-card-info">
                <h4>Concept Home 1 BHK prefab cottage by Loom Crafts</h4>
                <span>Starting from ₹21,34,000</span>
              </div>
            </div>
          </Link>

          <Link to="/designs/modalpine-1bhk" className="bhk-card-link">
            <div className="bhk-card">
              <img src={modalpin} alt="ModAlpine 1 BHK" />
              <div className="bhk-card-info">
                <h4>ModAlpine 1 BHK prefab cottage by Loom Crafts</h4>
                <span>Starting from ₹11,85,000</span>
              </div>
            </div>
          </Link>

          <Link to="/designs/saltbox-1bhk" className="bhk-card-link">
            <div className="bhk-card">
              <img src={saltbox} alt="SaltBox 1 BHK" />
              <div className="bhk-card-info">
                <h4>SaltBox 1 BHK prefab cottage by Loom Crafts</h4>
                <span>Starting from ₹21,35,000</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section className="bhk-info-section">
  <div className="bhk-info-container">

    <h2 className="bhk-info-title">What affects the final cost?</h2>

    <ol className="bhk-number-list">
      <li>
        <strong>Built-up area & plan complexity:</strong> Larger footprints, additional bedrooms/baths,
        double-height spaces, and large glazing push up material and fabrication time.
      </li>
      <li>
        <strong>Facade & finish choices:</strong> Exterior cladding (cement fiber/wood-look options),
        roofing (asphalt shingles/metal), flooring, kitchen & bath specs, decks/pergolas,
        and skylights are major variables.
      </li>
      <li>
        <strong>Site logistics (city/hills/coast):</strong> Transport distance, approach-road width/turning radius,
        and crane/boom requirements can vary between Delhi NCR, Mumbai, Pune, Goa, Bangalore,
        Shimla/Manali/Dehradun and other locations.
      </li>
      <li>
        <strong>Foundation type:</strong> Most flat sites use RCC plinth/columns; slopes/weak soils
        may need pedestals/piles—foundation is a site-specific cost (civil works).
      </li>
      <li>
        <strong>Customization & add-ons:</strong> Solar PV/hot-water, rainwater harvesting, grey-water reuse,
        upgraded MEPs, premium facades, and furniture all influence totals.
      </li>
    </ol>

    <h2 className="bhk-info-title">What’s included vs. excluded (typical)</h2>

    <p className="bhk-subtitle">Included in “starting from” price</p>
    <ul className="bhk-bullet-list">
      <li>LGSF structure</li>
      <li>Insulated wall/roof envelope</li>
      <li>Exterior cladding & roofing</li>
      <li>Doors/windows, internal walling</li>
      <li>Basic electricals and branded sanitary fittings (as per package)</li>
    </ul>

    <p className="bhk-subtitle">Typically excluded</p>
    <ul className="bhk-bullet-list">
      <li>Civil foundation, land leveling</li>
      <li>Local approvals/statutory fees</li>
      <li>External utility connections beyond the cottage</li>
      <li>Transportation & crane/boom (quoted per site)</li>
      <li>GST (taxes as applicable)</li>
    </ul>

    <p className="bhk-note">
      We always attach a clear inclusions/exclusions sheet with your quote.
    </p>

  </div>
</section>
<section className="timeline-section">
  <div className="timeline-container">

    <h2 className="timeline-title">Timelines &amp; process</h2>

    <ul className="timeline-list">
      <li>Design &amp; detailing: as per customizations</li>
      <li>Factory production: typically ~60–75 days</li>
      <li>
        On-site installation: ~2–4 weeks after the foundation is ready
        (subject to site access and weather)
      </li>
    </ul>

    <p className="timeline-text">
      Because most of the work happens in the factory, on-site time is shorter
      and cleaner than traditional construction—perfect for resorts and rental
      clusters.
    </p>

    <h2 className="timeline-title">
      Sample budgeting checklist (fast estimate)
    </h2>

    <ul className="timeline-list">
      <li>Base unit (pick your model &amp; size) — from the tables above</li>
      <li>
        Foundation (RCC plinth/columns or pedestals/piles) — site dependent
      </li>
      <li>Transport &amp; crane — distance/access dependent</li>
      <li>GST — as per regulation</li>
      <li>
        Optional upgrades — deck/pergola, facade, interiors, solar, etc.
      </li>
      <li>Contingency — 5–10% for site surprises</li>
    </ul>

    <p className="timeline-text">
      Tip: if you’re building a rental homestay, model the ROI with realistic
      occupancy and nightly rates in your location (Goa, Lonavala, Coorg,
      Rishikesh, Jaipur, etc.). Shorter build times mean revenue sooner.
    </p>

    <h2 className="timeline-title">Ready to price your plot?</h2>

    <ul className="timeline-list">
      <li>
        Send us your location pin, plot dimensions, and preferred model(s).
      </li>
      <li>
        We’ll revert with a transparent BOQ + timeline, factoring in foundation
        and logistics for your site.
      </li>
      <li>
        Want a quick call? <strong>+91 84484 40556</strong> or{" "}
        <a href="mailto:info@loomcrafts.com">info@loomcrafts.com</a>
      </li>
      <li>Or enquire directly from the model pages above</li>
      <li>
        <a href="#">Check our Project page</a>
      </li>
      <li>
        <a href="#">Download our catalog</a>
      </li>
    </ul>

  </div>
</section>
<section className="contact-section">
  <div className="contact-header">
    <h2>contact us</h2>
  </div>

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
      <textarea placeholder="Kindly tell us more about your requirements"></textarea>
    </div>

    <button type="submit" className="contact-submit">
      Submit
    </button>

  </form>
</section>
<section className="discussion-section">
  <div className="discussion-container">

    <Link to="/contact" className="discussion-title">
      Like to discuss more ? Tell us your requirements →
    </Link>

    <p className="discussion-subtext">
      We do projects all over the country, contact us today for more information
    </p>

    <p className="discussion-contact">
      Call / Whatsapp:{" "}
      <a href="tel:+918448440556">+91 84484 40556</a> | Email:{" "}
      <a href="mailto:info@loomcrafts.com">info@loomcrafts.com</a>
    </p>

    <div className="discussion-b2b">
      <p><strong>B2B / Architects / Designers / Projects:</strong></p>
      <p>
        Mr Rahul Jindal:{" "}
        <a href="tel:+919871122239">+91 98711 22239</a> |{" "}
        <a href="mailto:rahul@loomcrafts.com">rahul@loomcrafts.com</a>
      </p>
      <p>
        Ms Parul Jindal:{" "}
        <a href="tel:+919920386064">+91 99203 86064</a> |{" "}
        <a href="mailto:parul@loomcrafts.com">parul@loomcrafts.com</a>
      </p>
    </div>

    <div className="discussion-address">
      <p className="discussion-address-title">
        Head office &amp; Manufacturing unit:
      </p>
      <p>
        A-7/98 South Side GT Road Industrial Area,
        Ghaziabad-201009, UP, India
      </p>
    </div>

    <div className="discussion-socials">
      <a href="#" aria-label="Instagram" className="icon instagram">I</a>
      <a href="#" aria-label="Facebook" className="icon facebook">f</a>
      <a href="#" aria-label="LinkedIn" className="icon linkedin">in</a>
      <a href="#" aria-label="YouTube" className="icon youtube">▶</a>
    </div>

  </div>
</section>
<section className="faq-section">
  <div className="faq-header">
    <h2>Frequently asked questions (FAQ)</h2>
  </div>

  <div className="faq-container">

    <div className="faq-item">
      <h3 className="faq-question">
        What is the price of a 1 BHK prefab modular home?
      </h3>
      <p className="faq-answer">
        Most 1 BHK models start from ₹11.85 lakh to ₹28.15 lakh depending on
        design, size, finishes, and site logistics. Final pricing can vary by
        location (e.g. Delhi NCR, Goa, Bangalore, Shimla, Coorg) due to transport
        and on-site requirements.
      </p>
    </div>

    <hr className="faq-divider" />

    <div className="faq-item">
      <h3 className="faq-question">
        How much area does a 1 BHK prefab cottage typically cover?
      </h3>
      <p className="faq-answer">
        Typical built-up areas range ~420–900 sq ft, depending on the model
        (A-Frame, ModAlpine, AlpineVilla, SaltBox, BarnHouse, Cabana A/B,
        Concept Home). Ask for layout PDFs to match your plot size and FAR rules.
      </p>
    </div>

    <hr className="faq-divider" />

    <div className="faq-item">
      <h3 className="faq-question">
        How long will it take to manufacture and install a 1 BHK?
      </h3>
      <p className="faq-answer">
        Production is usually ~60 days in our factory; site installation is
        rapid once the foundation is ready. Timelines can shift slightly based
        on monsoon logistics and remote hill/coastal sites.
      </p>
    </div>

    <hr className="faq-divider" />

    <div className="faq-item">
      <h3 className="faq-question">
        What’s included in the base price?
      </h3>
      <p className="faq-answer">
        The base generally includes LGSF structure, insulated wall/roof envelope,
        exterior cladding, roofing, doors/windows, internal walling, basic
        electricals, and branded bathroom fittings. Interiors, decking/pergola,
        premium cladding, appliances, and furniture are optional upgrades.
      </p>
    </div>

  </div>
</section>
<section className="faq-extra-section">
  <div className="faq-extra-container">

    <div className="faq-extra-item">
      <h3 className="faq-extra-question">
        What’s not included (typical exclusions)?
      </h3>
      <p className="faq-extra-answer">
        Civil foundation, land leveling, boundary walls, statutory approvals,
        utility connections, site-run wiring/plumbing beyond the cottage, GST,
        and transport/crane charges are usually outside the base scope. We’ll
        share a clear inclusions/exclusions sheet with your quote.
      </p>
    </div>

    <hr className="faq-extra-divider" />

    <div className="faq-extra-item">
      <h3 className="faq-extra-question">
        Which foundation is recommended for a 1 BHK prefab home?
      </h3>
      <p className="faq-extra-answer">
        On flat land we usually use an RCC plinth or columns; on slopes/hilly
        areas (e.g., Shimla, Manali, Dehradun) we may use elevated
        pedestals/piles. Final foundation is engineered after soil/level
        surveys.
      </p>
    </div>

    <hr className="faq-extra-divider" />

    <div className="faq-extra-item">
      <h3 className="faq-extra-question">
        Do your 1 BHK modular cottages meet Indian building codes?
      </h3>
      <p className="faq-extra-answer">
        Yes—our homes are engineered to relevant IS codes for structural, wind,
        and seismic loads. We provide drawings and technical documents to help
        you secure local approvals.
      </p>
    </div>

    <hr className="faq-extra-divider" />

    <div className="faq-extra-item">
      <h3 className="faq-extra-question">
        How weather-resistant and energy-efficient is a 1 BHK prefab?
      </h3>
      <p className="faq-extra-answer">
        The insulated envelope provides thermal and acoustic comfort across
        hot, cold, and humid climates (e.g., Rajasthan, Himachal,
        Kerala/Goa). Proper sealing and materials ensure low maintenance and
        lower running costs over time.
      </p>
    </div>

  </div>
</section>
<section className="faq-more-section">
  <div className="faq-more-container">

    <div className="faq-more-item">
      <h3 className="faq-more-question">
        Can I customize the 1 BHK layout and finishes?
      </h3>
      <p className="faq-more-answer">
        Absolutely—choose facades, cladding, roofing styles, floorings,
        bathroom/kitchen specs, decks, pergolas, skylights and more. Minor plan
        tweaks are common; larger structural changes are evaluated case-by-case.
      </p>
    </div>

    <hr className="faq-more-divider" />

    <div className="faq-more-item">
      <h3 className="faq-more-question">
        Can a prefab 1 BHK be moved later?
      </h3>
      <p className="faq-more-answer">
        Yes—modules can be dismantled and relocated, making them ideal for
        resorts, rentals, and farm plots. Relocation costs depend on distance,
        access roads, and crane availability.
      </p>
    </div>

    <hr className="faq-more-divider" />

    <div className="faq-more-item">
      <h3 className="faq-more-question">
        What are the transport and site-access requirements?
      </h3>
      <p className="faq-more-answer">
        Modules ship by truck; we check approach roads, turning radius, and
        unloading space. A crane or boom truck may be required at delivery for
        tight city sites (e.g., Mumbai, Pune) or hill properties.
      </p>
    </div>

    <hr className="faq-more-divider" />

    <div className="faq-more-item">
      <h3 className="faq-more-question">
        What warranty and design life do you offer?
      </h3>
      <p className="faq-more-answer">
        We provide a 20-year warranty on structure and leakage, with a design
        life of 50+ years with regular maintenance. A recommended maintenance
        checklist is shared at handover.
      </p>
    </div>

    <hr className="faq-more-divider" />

    <div className="faq-more-item">
      <h3 className="faq-more-question">
        Do you assist with permissions and government approvals?
      </h3>
      <p className="faq-more-answer">
        Local approvals are typically taken by the owner, but we supply
        structural drawings, load data, fire/electrical specs and vendor
        documents to support the process. Rules vary by municipality and use
        case (farmhouse vs homestay vs resort).
      </p>
    </div>

  </div>
</section>
<section className="faq-last-section">
  <div className="faq-last-container">

    <div className="faq-last-item">
      <h3 className="faq-last-question">
        What utilities are provisioned inside the cottage?
      </h3>
      <p className="faq-last-answer">
        We deliver internal electrical wiring, lighting points, bathroom
        plumbing, and sanitary fittings as per the chosen package. External
        connections to power, water, and septic/STP are arranged at site by the
        client/contractor.
      </p>
    </div>

    <hr className="faq-last-divider" />

    <div className="faq-last-item">
      <h3 className="faq-last-question">
        Can I add solar, rainwater harvesting, or a grey-water system?
      </h3>
      <p className="faq-last-answer">
        Yes—solar PV, solar water heating, rainwater harvesting, and grey-water
        reuse can be integrated or made “ready-for-future” with conduits and
        roof loading planned upfront.
      </p>
    </div>

    <hr className="faq-last-divider" />

    <div className="faq-last-item">
      <h3 className="faq-last-question">
        Are 1 BHK prefab homes suitable for rentals and homestays?
      </h3>
      <p className="faq-last-answer">
        Definitely—1 BHK units are popular as Airbnb/holiday rentals in Goa,
        Lonavala, Rishikesh, Jaipur, Coorg and beyond. Fast build times and
        predictable costs help you start generating revenue sooner.
      </p>
    </div>

    <hr className="faq-last-divider" />

    <div className="faq-last-item">
      <h3 className="faq-last-question">
        What are the payment terms for a 1 BHK order?
      </h3>
      <p className="faq-last-answer">
        Payments are milestone-based—typically booking advance, factory
        production, dispatch, and installation. The exact schedule is shared in
        your quotation.
      </p>
    </div>

    <hr className="faq-last-divider" />

    <div className="faq-last-item">
      <h3 className="faq-last-question">
        Is GST included in the listed prices?
      </h3>
      <p className="faq-last-answer">
        Quoted rates are usually exclusive of GST; taxes apply as per current
        regulations. Transportation and crane are itemized based on location
        (Delhi NCR vs long-haul to the Northeast, etc.).
      </p>
    </div>

  </div>
</section>
<section className="faq-support-section">
  <div className="faq-support-container">

    <div className="faq-support-item">
      <h3 className="faq-support-question">
        What after-sales support is available?
      </h3>
      <p className="faq-support-answer">
        We provide warranty support and can offer AMC/paid service if you prefer
        scheduled maintenance. You’ll also get an owner’s manual with cleaning
        and inspection intervals.
      </p>
    </div>

    <hr className="faq-support-divider" />

    <div className="faq-support-item">
      <h3 className="faq-support-question">
        Where do you build and install 1 BHK prefab homes in India?
      </h3>
      <p className="faq-support-answer">
        We deliver pan-India—Delhi NCR, Noida, Gurgaon, Jaipur, Lucknow, Mumbai,
        Pune, Goa, Nashik, Bangalore, Hyderabad, Chennai, Coimbatore, Kerala,
        Kolkata, Bhubaneswar, Guwahati, Raipur—with site checks to plan transport
        and installation smoothly.
      </p>
    </div>

  </div>
</section>


</main>
  )
}
