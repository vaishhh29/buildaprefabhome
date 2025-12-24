import "./page.css"
import { Link } from "react-router-dom";
import twoBhkHero from "../2bhk/assets/2bhk.avif"
import aframe2bhk from "../2bhk/assets/aframe2bhk.jpg"
import aframe2bhk2 from "../2bhk/assets/Aframe2bhkdesign2.jpg"
import vista2bhk from "../2bhk/assets/vista2bhk.jpg"
import aurora2bhk from "../2bhk/assets/aurora2bhk.jpg"
import alpineVilla2bhk from "../2bhk/assets/alpinevilla2bhk.jpg"
import cabanaA2bhk from "../2bhk/assets/cabanaA2bhk.jpg"
import concept2bhk from "../2bhk/assets/concept2bhk.jpg"
import modalpine2bhk from "../2bhk/assets/mod2bhk.jpg"
import podvilla2bhk from "../2bhk/assets/podvilla2bhk.jpg"
import modroomXL2bhk from "../2bhk/assets/modroom2bhk.jpg"
import barnhouse2bhk from "../2bhk/assets/barnhouse2bhk.jpg"
export default function TwoBHKPage() {
  return (
    <main>
     <section className="prefab-hero">
  <img
    src={twoBhkHero}   // import your image
    alt="2BHK Prefab Modular Homes & Cottages"
    className="prefab-hero-img"
  />

  <div className="prefab-hero-overlay">
    <div className="prefab-hero-content">
      <div className="prefab-hero-breadcrumb">
        Home › Designs › 2 BHK Prefab Modular Homes &amp; Cottages
      </div>

      <h1 className="prefab-hero-title">
        2BHK Prefab Modular<br />
        Homes &amp; Cottages
      </h1>
    </div>
  </div>
</section>

<section className="bhk2-content-section">
  <div className="bhk2-content-container">
    <p>
      Our 2 BHK prefab modular homes are among the most popular choices for families
      and resort developers who need spacious layouts with modern design. At Loom Crafts,
      we offer a wide range of 2 bedroom prefabricated houses such as the elegant
      A-Frame 2BHK (₹37–47 lakh), stylish Vista 2BHK (₹36.61 lakh), the contemporary
      Aurora 2BHK (₹40.65 lakh), practical ModRoom XL 2BHK (₹38.30 lakh), sophisticated
      AlpineVilla 2BHK (₹31–36 lakh), rustic BarnHouse 2BHK (₹37.85 lakh), premium
      Cabana A 2BHK (₹31.90 lakh), sleek Prism A 2BHK (₹40.12 lakh), innovative Concept
      Home 2BHK (₹31.86–37.55 lakh), and the highly affordable ModAlpine 2BHK (₹23–28 lakh).
    </p>

    <p>
      With production timelines of just 60–75 days, these ready-to-move modular cottages
      are perfect for farmhouses, second homes, vacation rentals, eco-resorts, boutique
      hotels, and residential communities. Designed with light gauge steel, superior
      insulation, waterproof cladding, branded fittings, and eco-friendly materials,
      our 2BHK prefab homes come with a 20-year warranty and over 50 years design life.
    </p>

    <p>
      Whether you want a farmhouse near Delhi NCR, Gurgaon, or Noida, a resort villa
      in Goa, Coorg, or Kerala, or a weekend home in Lonavala or Pune, Loom Crafts
      delivers customized 2 BHK prefabricated houses tailored to your lifestyle.
    </p>

    <div className="bhk2-price-block">
      <p className="bhk2-range">
        <strong>Range:</strong> ₹23.50 lakh – ₹47.30 lakh (starting)
      </p>

     <ul className="bhk2-price-list">
  <li><span className="model-name">ModAlpine 2BHK</span> — ₹23,50,000</li>
  <li><span className="model-name">PodVilla 2BHK</span> — ₹27,30,000</li>
  <li><span className="model-name">AlpineVilla 2BHK</span> — ₹31,38,000</li>
  <li><span className="model-name">Cabana A 2BHK</span> — ₹31,90,000</li>
  <li><span className="model-name">Concept Home 2BHK</span> — ₹31,86,000</li>
  <li><span className="model-name">Vista 2BHK</span> — ₹36,61,000</li>
  <li><span className="model-name">BarnHouse 2BHK</span> — ₹37,85,000</li>
  <li><span className="model-name">ModRoom XL 2BHK</span> — ₹38,30,000</li>
  <li><span className="model-name">Aurora 2BHK</span> — ₹40,65,000</li>
  <li><span className="model-name">A-Frame 2BHK (Design 2)</span> — ₹37,30,000</li>
  <li><span className="model-name">A-Frame 2BHK</span> — ₹47,30,000</li>
</ul>


      <p className="bhk2-explore">
        See designs &amp; specs: <span>2 BHK Prefab Modular Homes &amp; Cottages 👉</span>
      </p>
    </div>
  </div>
</section>
 {/* ===== 2 BHK DESIGNS HEADER ===== */}
      <section className="bhk2-designs">
        <div className="bhk2-designs-header">2 BHK designs</div>

        <div className="bhk2-designs-row">
          {/* CARD 1 */}
          <Link to="/a-frame-2bhk" className="bhk2-card-link">
            <div className="bhk2-card">
              <div className="bhk2-image-wrap">
                <img src={aframe2bhk} alt="A Frame 2BHK" />
              </div>
              <div className="bhk2-card-info">
                <h4>A Frame 2BHK Modular Cottage by Loom Crafts</h4>
                <span>Starting from ₹47,30,000</span>
              </div>
            </div>
          </Link>

          {/* CARD 2 */}
          <Link to="/a-frame-2bhk-design-2" className="bhk2-card-link">
            <div className="bhk2-card">
              <div className="bhk2-image-wrap">
                <img src={aframe2bhk2} alt="A Frame 2BHK Design 2" />
              </div>
              <div className="bhk2-card-info">
                <h4>A Frame 2BHK Design 2 Modular Cottage by Loom Crafts</h4>
                <span>Starting from ₹37,30,000</span>
              </div>
            </div>
          </Link>

          {/* CARD 3 */}
          <Link to="/vista-2bhk" className="bhk2-card-link">
            <div className="bhk2-card">
              <div className="bhk2-image-wrap">
                <img src={vista2bhk} alt="Vista 2BHK" />
              </div>
              <div className="bhk2-card-info">
                <h4>Vista 2BHK Modular Cottage by Loom Crafts</h4>
                <span>Starting from ₹36,61,000</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ===== ROW 2 ===== */}
      <section className="bhk2x-designs">
        <div className="bhk2x-row">
          <Link to="/aurora-2bhk" className="bhk2x-link">
            <div className="bhk2x-card bhk2x-dark">
              <div className="bhk2x-img-wrap">
                <img src={aurora2bhk} alt="Aurora 2BHK" />
              </div>
              <div className="bhk2x-info">
                <h4>Aurora 2BHK Modular Cottage by Loom Crafts</h4>
                <span>Starting from ₹40,65,000</span>
              </div>
            </div>
          </Link>

          <Link to="/alpinevilla-2bhk" className="bhk2x-link">
            <div className="bhk2x-card">
              <div className="bhk2x-img-wrap">
                <img src={alpineVilla2bhk} alt="AlpineVilla 2BHK" />
              </div>
              <div className="bhk2x-info">
                <h4>AlpineVilla 2BHK Modular Cottage by Loom Crafts</h4>
                <span>Starting from ₹31,38,000</span>
              </div>
            </div>
          </Link>

          <Link to="/cabana-a-2bhk" className="bhk2x-link">
            <div className="bhk2x-card">
              <div className="bhk2x-img-wrap">
                <img src={cabanaA2bhk} alt="Cabana A 2BHK" />
              </div>
              <div className="bhk2x-info">
                <h4>Cabana 'A' 2BHK Modular Cottage by Loom Crafts</h4>
                <span>Starting from ₹31,90,000</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ===== ROW 3 ===== */}
      <section className="bhk2y-designs">
        <div className="bhk2y-row">
          <Link to="/concept-home-2bhk" className="bhk2y-link">
            <div className="bhk2y-card">
              <div className="bhk2y-img-wrap">
                <img src={concept2bhk} alt="Concept Home 2BHK" />
              </div>
              <div className="bhk2y-info">
                <h4>Concept Home 2BHK Modular Cottage by Loom Crafts</h4>
                <span>Starting from ₹31,86,000</span>
              </div>
            </div>
          </Link>

          <Link to="/modalpine-2bhk" className="bhk2y-link">
            <div className="bhk2y-card">
              <div className="bhk2y-img-wrap">
                <img src={modalpine2bhk} alt="ModAlpine 2BHK" />
              </div>
              <div className="bhk2y-info">
                <h4>ModAlpine 2BHK Modular Cottage by Loom Crafts</h4>
                <span>Starting from ₹23,50,000</span>
              </div>
            </div>
          </Link>

          <Link to="/podvilla-2bhk" className="bhk2y-link">
            <div className="bhk2y-card">
              <div className="bhk2y-img-wrap">
                <img src={podvilla2bhk} alt="PodVilla 2BHK" />
              </div>
              <div className="bhk2y-info">
                <h4>The PodVilla 2BHK Modular Cottage by Loom Crafts</h4>
                <span>Starting from ₹27,30,000</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ===== ROW 4 ===== */}
      <section className="bhk2z-designs">
        <div className="bhk2z-row">
          <Link to="/modroom-xl-2bhk" className="bhk2z-link">
            <div className="bhk2z-card">
              <div className="bhk2z-img-wrap">
                <img src={modroomXL2bhk} alt="Modroom XL 2BHK" />
              </div>
              <div className="bhk2z-info">
                <h4>Modroom XL 2BHK Modular Cottage by Loom Crafts</h4>
                <span>Starting from ₹38,30,000</span>
              </div>
            </div>
          </Link>

          <Link to="/barnhouse-2bhk" className="bhk2z-link">
            <div className="bhk2z-card">
              <div className="bhk2z-img-wrap">
                <img src={barnhouse2bhk} alt="BarnHouse 2BHK" />
              </div>
              <div className="bhk2z-info">
                <h4>BarnHouse 2BHK Modular Cottage by Loom Crafts</h4>
                <span>Starting from ₹37,85,000</span>
              </div>
            </div>
          </Link>
        </div>
      </section>
<section className="cost-info-section">
  <div className="cost-info-container">

    <h2 className="cost-info-title">
      What affects the final cost?
    </h2>

    <ol className="cost-info-list">
      <li>
        <strong>Built-up area & plan complexity:</strong> Larger footprints, additional bedrooms/baths,
        double-height spaces, and large glazing push up material and fabrication time.
      </li>
      <li>
        <strong>Facade & finish choices:</strong> Exterior cladding, roofing, flooring,
        kitchen & bath specs, decks/pergolas, and skylights are major variables.
      </li>
      <li>
        <strong>Site logistics:</strong> Transport distance, approach-road width/turning radius,
        and crane/boom requirements vary by location.
      </li>
      <li>
        <strong>Foundation type:</strong> RCC plinth/columns for flat sites; pedestals/piles
        for slopes or weak soil conditions.
      </li>
      <li>
        <strong>Customization & add-ons:</strong> Solar, rainwater harvesting,
        upgraded MEPs, premium facades, and furniture.
      </li>
    </ol>

    <h2 className="cost-info-title">
      What’s included vs. excluded (typical)
    </h2>

    <p className="cost-info-subtitle">Included in “starting from” price</p>

    <ul className="cost-info-bullets">
      <li>LGSF structure</li>
      <li>Insulated wall/roof envelope</li>
      <li>Exterior cladding & roofing</li>
      <li>Doors/windows, internal walling</li>
      <li>Basic electricals & branded sanitary fittings</li>
    </ul>

  </div>
</section>
<section className="timeline-clean-section">
  <div className="timeline-clean-container">

    <h2 className="timeline-clean-title">Timelines & process</h2>

    <ul className="timeline-clean-list">
      <li>Design & detailing: as per customizations</li>
      <li>Factory production: typically ~60–75 days</li>
      <li>
        On-site installation: ~2–4 weeks after the foundation is ready
        (subject to site access and weather)
      </li>
    </ul>

    <p className="timeline-clean-text">
      Because most of the work happens in the factory, on-site time is
      shorter and cleaner than traditional construction—perfect for
      resorts and rental clusters.
    </p>

    <h2 className="timeline-clean-title">
      Sample budgeting checklist (fast estimate)
    </h2>

    <ul className="timeline-clean-list">
      <li>Base unit (pick your model & size) — from the tables above</li>
      <li>Foundation (RCC plinth/columns or pedestals/piles) — site dependent</li>
      <li>Transport & crane — distance/access dependent</li>
      <li>GST — as per regulation</li>
      <li>Optional upgrades — deck/pergola, facade, interiors, solar, etc.</li>
      <li>Contingency — 5–10% for site surprises</li>
    </ul>

    <p className="timeline-clean-text">
      Tip: if you’re building a rental homestay, model the ROI with realistic
      occupancy and nightly rates in your location (Goa, Lonavala, Coorg,
      Rishikesh, Jaipur, etc.). Shorter build times mean revenue sooner.
    </p>

    <h2 className="timeline-clean-title">Ready to price your plot?</h2>

    <ul className="timeline-clean-list">
      <li>Send us your location pin, plot dimensions, and preferred model(s).</li>
      <li>
        We’ll revert with a transparent BOQ + timeline, factoring in
        foundation and logistics for your site.
      </li>
      <li>
        Want a quick call? +91 84484 40556 or
        <a href="mailto:info@loomcrafts.com">info@loomcrafts.com</a>
      </li>
      <li>Or enquire directly from the model pages above.</li>
      <li>Check our <a href="#">Project page</a></li>
      <li><a href="#">Download our catalog</a></li>
    </ul>

  </div>
</section>
<section className="cu-section">
  <div className="cu-header">
    <h2>contact us</h2>
  </div>

  <form className="cu-form">

    <div className="cu-row">
      <div className="cu-field">
        <label>First name *</label>
        <input type="text" placeholder="Enter your first name"></input>
      </div>

      <div className="cu-field">
        <label>Last name *</label>
        <input type="text" placeholder="Enter your last name"></input>
      </div>
    </div>

    <div className="cu-row">
      <div className="cu-field">
        <label>Phone *</label>
        <input type="text" placeholder="Enter your phone number"></input>
      </div>

      <div className="cu-field">
        <label>Email *</label>
        <input type="email" placeholder="Enter your email"></input>
      </div>
    </div>

    <div className="cu-field cu-full">
      <label>City, State *</label>
      <input type="text" placeholder="Kindly enter your city & state"></input>
    </div>

    <div className="cu-field cu-full">
      <label>Write a message *</label>
      <textarea placeholder="Kindly tell us more about your requirements"></textarea>
    </div>

    <button type="submit" className="cu-submit">Submit</button>

  </form>
</section>
 <section className="discuss-section">
      <div className="discuss-container">

        <Link to="/contact" className="discuss-title">
          Like to discuss more ? Tell us your requirements →
        </Link>

        <p className="discuss-subtext">
          We do projects all over the country, contact us today for more information
        </p>

        <p className="discuss-contact">
          Call / Whatsapp:
          <a href="tel:+918448440556"> +91 84484 40556</a>
          <span> | </span>
          Email:
          <a href="mailto:info@loomcrafts.com"> info@loomcrafts.com</a>
        </p>

        <div className="discuss-b2b">
          <p className="discuss-b2b-title">
            B2B / Architects / Designers / Projects:
          </p>

          <p>
            Mr Rahul Jindal:
            <a href="tel:+919871122239"> +91 98711 22239</a>
            <span> | </span>
            <a href="mailto:rahul@loomcrafts.com">rahul@loomcrafts.com</a>
          </p>

          <p>
            Ms Parul Jindal:
            <a href="tel:+919920386064"> +91 99203 86064</a>
            <span> | </span>
            <a href="mailto:parul@loomcrafts.com">parul@loomcrafts.com</a>
          </p>
        </div>

        <div className="discuss-address">
          <p className="discuss-address-title">
            Head office & Manufacturing unit:
          </p>
          <p>
            A-7/98 South Side GT Road Industrial Area, Ghaziabad-201009, UP, India
          </p>
        </div>

        <div className="discuss-socials">
          <a href="#" className="social instagram">IG</a>
          <a href="#" className="social facebook">FB</a>
          <a href="#" className="social linkedin">IN</a>
          <a href="#" className="social youtube">YT</a>
        </div>

      </div>
    </section>

     <section className="faq-section">

      {/* Header */}
      <div className="faq-header">
        <h2>Frequently asked questions (FAQ)</h2>
      </div>

      {/* Content */}
      <div className="faq-container">

        <div className="faq-item">
          <h3 className="faq-question">
            What is the price of a 2 BHK prefab modular home?
          </h3>
          <p className="faq-answer">
            Our 2 BHK models currently start from ₹23.50 lakh to ₹47.30 lakh
            (design, size, finishes and location logistics affect the final price).
          </p>
        </div>

        <hr className="faq-divider" />

        <div className="faq-item">
          <h3 className="faq-question">
            How much area does a typical 2 BHK prefab cover?
          </h3>
          <p className="faq-answer">
            Most 2 BHK layouts fall in the ~700–1,200 sq ft range
            (varies by model such as A-Frame, Vista, Aurora, ModRoom XL, etc.).
          </p>
        </div>

        <hr className="faq-divider" />

        <div className="faq-item">
          <h3 className="faq-question">
            How long does manufacturing and installation take?
          </h3>
          <p className="faq-answer">
            Factory production is usually ~60–75 days, with 2–4 weeks of
            on-site installation once the foundation is ready.
          </p>
        </div>

      </div>
    </section>
     <section className="faq-all-section">

      <div className="faq-all-container">

        <div className="faq-all-item">
          <h3 className="faq-all-question">
            What’s included in the base price?
          </h3>
          <p className="faq-all-answer">
            LGSF structure, insulated wall/roof envelope, exterior cladding,
            roofing, doors/windows, internal walling, basic electricals,
            and branded sanitary fittings.
          </p>
        </div>

        <hr className="faq-all-divider" />

        <div className="faq-all-item">
          <h3 className="faq-all-question">
            What’s typically excluded?
          </h3>
          <p className="faq-all-answer">
            Civil foundation, site leveling, local approvals, external utility
            connections, GST, transport & crane charges
            (quoted separately by location).
          </p>
        </div>

        <hr className="faq-all-divider" />

        <div className="faq-all-item">
          <h3 className="faq-all-question">
            Which foundation is recommended for 2 BHK cottages?
          </h3>
          <p className="faq-all-answer">
            Usually RCC plinth/columns on level plots; elevated
            pedestals/piles for slopes or weak soils
            (final design after soil/level survey).
          </p>
        </div>

        <hr className="faq-all-divider" />

        <div className="faq-all-item">
          <h3 className="faq-all-question">
            Do your 2 BHK modular homes meet Indian building codes?
          </h3>
          <p className="faq-all-answer">
            Yes—engineered to relevant IS codes for structural,
            wind and seismic loads. We provide drawings/specs
            to support local approvals.
          </p>
        </div>

        <hr className="faq-all-divider" />

        <div className="faq-all-item">
          <h3 className="faq-all-question">
            Can I customize plans and finishes?
          </h3>
          <p className="faq-all-answer">
            Absolutely—facades, cladding, roofing, flooring,
            bathroom/kitchen specs, decks, pergolas and skylights
            can be tailored to your brief.
          </p>
        </div>

      </div>
    </section>
      <section className="faq-extra-section">

      <div className="faq-extra-container">

        <div className="faq-extra-item">
          <h3 className="faq-extra-question">
            How energy-efficient and weather-resistant are your prefab homes?
          </h3>
          <p className="faq-extra-answer">
            Our prefab homes feature an insulated envelope that enhances
            thermal and acoustic comfort in hot, cold, and coastal climates.
            Detailed construction minimizes heat gain and leakage, ensuring
            energy efficiency and weather resistance.
          </p>
        </div>

        <hr className="faq-extra-divider" />

        <div className="faq-extra-item">
          <h3 className="faq-extra-question">
            Can the 2 BHK be expanded later?
          </h3>
          <p className="faq-extra-answer">
            Yes—modular bays can be planned for future extensions
            (rooms/decks) with minimal disruption if considered during design.
          </p>
        </div>

        <hr className="faq-extra-divider" />

        <div className="faq-extra-item">
          <h3 className="faq-extra-question">
            How are the homes transported and off-loaded?
          </h3>
          <p className="faq-extra-answer">
            Modules ship by truck; we check access roads and turning radii.
            Cranes/boom trucks may be required for hill/coastal or tight city sites.
          </p>
        </div>

        <hr className="faq-extra-divider" />

        <div className="faq-extra-item">
          <h3 className="faq-extra-question">
            What is the warranty and design life of your prefab homes?
          </h3>
          <p className="faq-extra-answer">
            Our prefab homes come with a 20-year warranty covering structure
            and leakage, and they have a design life of over 50 years with
            routine maintenance.
          </p>
        </div>

        <hr className="faq-extra-divider" />

        <div className="faq-extra-item">
          <h3 className="faq-extra-question">
            How do the payment terms work for your prefab homes?
          </h3>
          <p className="faq-extra-answer">
            Our payment terms are milestone-based, including a booking advance,
            factory production, dispatch, and installation stages.
            Detailed terms will be shared in your quotation.
          </p>
        </div>

      </div>
    </section>
     <section className="faq-support-section">

      <div className="faq-support-container">

        <div className="faq-support-item">
          <h3 className="faq-support-question">
            Is GST included in prices shown?
          </h3>
          <p className="faq-support-answer">
            Rates are generally exclusive of GST; taxes and location-based
            logistics are itemized on your quote.
          </p>
        </div>

        <hr className="faq-support-divider" />

        <div className="faq-support-item">
          <h3 className="faq-support-question">
            Do you deliver pan-India?
          </h3>
          <p className="faq-support-answer">
            Yes—Delhi NCR, Mumbai, Pune, Goa, Bangalore, Hyderabad, Chennai,
            Jaipur, Shimla, Coorg, Kolkata, Guwahati and more
            (subject to site access).
          </p>
        </div>

      </div>
    </section>
    



    </main>
  )
}
