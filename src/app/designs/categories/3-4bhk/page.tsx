import "./page.css"
import bhk34Hero from "../3-4bhk/assets/doubleA34bhk.jpg"
import doubleAFrame34bhk from "../3-4bhk/assets/doubleA34bhk.jpg"
import aframe3bhk from "../3-4bhk/assets/Aframe3bhk.jpg"
import barnhouse3bhk from "../3-4bhk/assets/barn3bhk.jpg"
import modalpine3bhk from "../3-4bhk/assets/modalpin3bhk.jpg"
import conceptHome3bhk from "../3-4bhk/assets/concept3bhk.jpg"
import cabanaA3bhk from "../3-4bhk/assets/cabanaA3bhk.jpg"
import { Link } from "react-router-dom"
export default function ThreeFourBHKPage() {
  return (
    <main>
      <section className="bhk34-hero-section">
  {/* Background Image */}
  <img
    src={bhk34Hero}
    alt="3 & 4 BHK Prefab Modular Homes & Cottages"
    className="bhk34-hero-img"
  />

  {/* Content */}
  <div className="bhk34-hero-content">
    <div className="bhk34-breadcrumb">
      Home • Designs • 3&4 BHK Prefab Modular Homes & Cottages
    </div>

    <h1 className="bhk34-hero-title">
      3&4 BHK Prefab <br />
      Modular Homes & <br />
      Cottages
    </h1>
  </div>
</section>

<section className="bhk34-content-section">
  <div className="bhk34-content-wrapper">

    <p className="bhk34-paragraph">
      Loom Crafts offers premium 3 & 4 BHK prefab modular homes and cottages for families,
      farmhouses, and luxury resorts that demand more space and comfort. With thoughtfully
      designed layouts including multiple bedrooms, large living and dining areas, modern
      kitchens, and spacious bathrooms, these homes are perfect for permanent living,
      weekend retreats, or hospitality projects. Built using advanced modular technology,
      our prefab homes are delivered and installed within 60–90 days, ensuring speed and
      zero construction hassles. Every 3 & 4 BHK modular home is fully customizable to
      match your land, lifestyle, and budget. Backed by a 20-year warranty, superior
      insulation, and sustainable eco-friendly materials, these homes combine space,
      luxury, and durability. Whether you need a spacious family farmhouse, a high-end
      villa, or a cluster of resort cottages, Loom Crafts makes luxury living easy, fast,
      and sustainable.
    </p>

    <p className="bhk34-paragraph">
      For those who need more space and grandeur, our 3 BHK and 4 BHK prefab modular villas
      are designed as full-scale family homes and premium resort cottages. Starting from
      ₹41 lakh for BarnHouse 3BHK and going up to ₹98 lakh for 4 BHK luxury modular villas,
      these homes combine modern design, superior durability, and quick installation.
      Options include the striking A-Frame 3 & 4 BHK (₹53–98 lakh), rustic yet modern
      BarnHouse 3BHK (₹41.60 lakh), premium Cabana A 3BHK (₹56.75 lakh), contemporary
      Concept Home 3BHK (₹53.40 lakh), and stylish ModAlpine 3BHK (₹41.65 lakh). Perfect
      for luxury farmhouses, second homes, boutique resorts, and holiday villas, these
      homes are manufactured in our factory with precision engineering, energy-efficient
      insulation, and premium interiors. With timelines of just 75–90 days, clients can
      avoid the delays of traditional construction and enjoy a 20-year warranty on
      structure and leakage. Whether you are building a luxury farmhouse in Delhi NCR or
      Gurgaon, a boutique resort in Goa, Kerala, or Coorg, a vacation villa in Lonavala,
      Pune, or Jaipur, or a mountain retreat in Shimla, Manali, Rishikesh, or Dehradun,
      our large modular prefab homes deliver unmatched quality, design flexibility, and
      sustainability.
    </p>

    <ul className="bhk34-list">
      <li>Range: ₹41.60 lakh – ₹65.40 lakh (starting)</li>
      <li>Popular models & prices (starting):</li>
    </ul>

    <ul className="bhk34-sublist">
  <li><span className="model-name">BarnHouse 3 BHK</span> — ₹41,60,000</li>
  <li><span className="model-name">ModAlpine 3 BHK</span> — ₹41,65,000</li>
  <li><span className="model-name">Concept Home 3 BHK</span> — ₹42,65,000</li>
  <li><span className="model-name">A-Frame 3 BHK</span> — ₹53,20,000</li>
  <li><span className="model-name">Cabana ‘A’ 3 BHK</span> — ₹56,75,000</li>
  <li><span className="model-name">Double A-Frame 3/4 BHK</span> — ₹65,40,000</li>
</ul>

    <p>Browse the collection: 3 & 4 BHK Prefab Modular Homes & Cottages👉</p>

  </div>
</section>
<section className="bhk34-designs">
  {/* Header */}
  <div className="bhk34-header">
    3&4 BHK designs
  </div>

  {/* Cards Row */}
  <div className="bhk34-row">

    {/* CARD 1 */}
    <Link to="/double-a-frame-3-4-bhk" className="bhk34-card">
      <div className="bhk34-img-wrap">
        <img src={doubleAFrame34bhk} alt="Double A Frame 3/4 BHK" />
      </div>
      <div className="bhk34-info">
        <h4>Double A Frame 3/4 BHK Prefab Modular Cottage by Loom Crafts</h4>
        <span>Starting from ₹65,40,000</span>
      </div>
    </Link>

    {/* CARD 2 – DARK IMAGE */}
    <Link to="/a-frame-3-bhk" className="bhk34-card bhk34-dark">
      <div className="bhk34-img-wrap">
        <img src={aframe3bhk} alt="A Frame 3 BHK" />
      </div>
      <div className="bhk34-info">
        <h4>A Frame 3 BHK Prefab Modular Cottage by Loom Crafts</h4>
        <span>Starting from ₹53,20,000</span>
      </div>
    </Link>

    {/* CARD 3 */}
    <Link to="/barnhouse-3-bhk" className="bhk34-card">
      <div className="bhk34-img-wrap">
        <img src={barnhouse3bhk} alt="Barn House 3 BHK" />
      </div>
      <div className="bhk34-info">
        <h4>Barn House 3 BHK Prefab Modular Cottage by Loom Crafts</h4>
        <span>Starting from ₹41,60,000</span>
      </div>
    </Link>

  </div>
</section>
<section className="bhk34-designs">

  <div className="bhk34-row1">
    {/* CARD 1 */}
    <Link to="/modalpine-3bhk" className="bhk34-card">
      <div className="bhk34-img-wrap">
        <img
          src={modalpine3bhk}
          alt="ModAlpine 3 BHK Prefab Modular Cottage"
        />
      </div>
      <div className="bhk34-info">
        <h4>
          ModAlpine 3 BHK Prefab Modular Cottage by Loom Crafts
        </h4>
        <span>Starting from ₹41,65,000</span>
      </div>
    </Link>

    {/* CARD 2 */}
    <Link to="/concept-home-3bhk" className="bhk34-card">
      <div className="bhk34-img-wrap">
        <img
          src={conceptHome3bhk}
          alt="Concept Home 3 BHK Prefab Modular Cottage"
        />
      </div>
      <div className="bhk34-info">
        <h4>
          Concept Home 3 BHK Prefab Modular Cottage by Loom Crafts
        </h4>
        <span>Starting from ₹42,65,000</span>
      </div>
    </Link>

    {/* CARD 3 */}
    <Link to="/cabana-a-3bhk" className="bhk34-card">
      <div className="bhk34-img-wrap">
        <img
          src={cabanaA3bhk}
          alt="Cabana A 3 BHK Prefab Modular Cottage"
        />
      </div>
      <div className="bhk34-info">
        <h4>
          Cabana ‘A’ 3 BHK Prefab Modular Cottage by Loom Crafts
        </h4>
        <span>Starting from ₹56,75,000</span>
      </div>
    </Link>
  </div>
</section>
<section className="cost-info-section">
  <div className="cost-info-wrapper">

    <h2 className="cost-info-title">What affects the final cost?</h2>

    <p>
      1) Built-up area & plan complexity: Larger footprints, additional bedrooms/baths,
      double-height spaces, and large glazing push up material and fabrication time.
    </p>
    <p>
      2) Facade & finish choices: Exterior cladding (cement fiber/wood-look options),
      roofing (asphalt shingles/metal), flooring, kitchen & bath specs, decks/pergolas,
      and skylights are major variables.
    </p>
    <p>
      3) Site logistics (city/hills/coast): Transport distance, approach-road
      width/turning radius, and crane/boom requirements can vary between Delhi NCR,
      Mumbai, Pune, Goa, Bangalore, Shimla/Manali/Dehradun and other locations.
    </p>
    <p>
      4) Foundation type: Most flat sites use RCC plinth/columns; slopes/weak soils
      may need pedestals/piles—foundation is a site-specific cost (civil works).
    </p>
    <p>
      5) Customization & add-ons: Solar PV/hot-water, rainwater harvesting,
      grey-water reuse, upgraded MEPs, premium facades, and furniture all influence totals.
    </p>

    <h2 className="cost-info-title">What’s included vs. excluded (typical)</h2>

    <p className="cost-subtitle">Included in “starting from” price</p>
    <ul>
      <li>LGSF structure</li>
      <li>Insulated wall/roof envelope</li>
      <li>Exterior cladding & roofing</li>
      <li>Doors/windows, internal walling</li>
      <li>Basic electricals and branded sanitary fittings (as per package)</li>
    </ul>

    <p className="cost-subtitle">Typically excluded</p>
    <ul>
      <li>Civil foundation, land leveling</li>
      <li>Local approvals/statutory fees</li>
      <li>External utility connections beyond the cottage</li>
      <li>Transportation & crane/boom (quoted per site)</li>
      <li>GST (taxes as applicable)</li>
    </ul>

    <p className="cost-note">
      We always attach a clear inclusions/exclusions sheet with your quote.
    </p>

  </div>
</section>
<section className="info-section">

  <h3 className="section-heading">Timelines & process</h3>
  <ul className="info-list">
    <li>Design & detailing: as per customizations</li>
    <li>Factory production: typically ~60–75 days</li>
    <li>
      On-site installation: ~2–4 weeks after the foundation is ready
      (subject to site access and weather)
    </li>
  </ul>
  <p className="info-text">
    Because most of the work happens in the factory, on-site time is shorter
    and cleaner than traditional construction—perfect for resorts and rental
    clusters.
  </p>

  <h3 className="section-heading">Sample budgeting checklist (fast estimate)</h3>
  <ul className="info-list">
    <li>Base unit (pick your model & size) — from the tables above</li>
    <li>Foundation (RCC plinth/columns or pedestals/piles) — site dependent</li>
    <li>Transport & crane — distance/access dependent</li>
    <li>GST — as per regulation</li>
    <li>Optional upgrades — deck/pergola, facade, interiors, solar, etc.</li>
    <li>Contingency — 5–10% for site surprises</li>
  </ul>
  <p className="info-text">
    Tip: if you're building a rental homestay, model the ROI with realistic
    occupancy and nightly rates in your location (Goa, Lonavala, Coorg,
    Rishikesh, Jaipur, etc.). Shorter build times mean revenue sooner.
  </p>

  <h3 className="section-heading">Ready to price your plot?</h3>
  <ul className="info-list">
    <li>Send us your location pin, plot dimensions, and preferred model(s).</li>
    <li>
      We’ll revert with a transparent BOQ + timeline, factoring in foundation
      and logistics for your site.
    </li>
    <li>
      Want a quick call? +91 84484 40556 or info@loomcrafts.com
    </li>
    <li>Or enquire directly from the model pages above.</li>
    <li>Check our Project page</li>
    <li>Download our catalog</li>
  </ul>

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

    <button type="submit" className="contact-submit">Submit</button>

  </form>
</section>
<section className="contact-info-section">

  <div className="contact-info-top">
    <Link to="/contact" className="contact-main-link">
      Like to discuss more ? Tell us your requirements →
    </Link>
  </div>

  <p className="contact-subtext">
    We do projects all over the country, contact us today for more information
  </p>

  <p className="contact-line">
    Call / Whatsapp: <a href="tel:+918448440556">+918448440556</a> |
    Email: <a href="mailto:info@loomcrafts.com">info@loomcrafts.com</a>
  </p>

  <div className="contact-b2b">
    <p className="contact-b2b-title">
      B2B / Architects / Designers / Projects:
    </p>

    <p>
      Mr Rahul Jindal:
      <a href="tel:+919871122239"> +919871122239</a> |
      <a href="mailto:rahul@loomcrafts.com"> rahul@loomcrafts.com</a>
    </p>

    <p>
      Ms Parul Jindal:
      <a href="tel:+919920386064"> +919920386064</a> |
      <a href="mailto:parul@loomcrafts.com"> parul@loomcrafts.com</a>
    </p>
  </div>

  <div className="contact-address">
    <span className="contact-address-title">
      Head office & Manufacturing unit:
    </span>
    <p>
      A-7/98 South Side GT Road Industrial Area,
      Ghaziabad-201009, UP, India
    </p>
  </div>

  <div className="contact-socials">
    <a href="#" className="social insta">IG</a>
    <a href="#" className="social fb">f</a>
    <a href="#" className="social linkedin">in</a>
    <a href="#" className="social youtube">▶</a>
  </div>

</section>
<section className="faq-section">

  <div className="faq-header">
    <h2>Frequently asked questions (FAQ)</h2>
  </div>

  <div className="faq-content">

    <div className="faq-item">
      <h4>What is the price range for 3 & 4 BHK prefab homes?</h4>
      <p>
        Pricing depends on built-up area, finishes, and site logistics.
        Share your plot/location and preferred model for a transparent BOQ and quote.
      </p>
    </div>

    <hr />

    <div className="faq-item">
      <h4>What sizes are typical for 3 & 4 BHK cottages?</h4>
      <p>
        Most 3 BHK plans fall around ~1,100–1,800 sq ft;
        4 BHK around ~1,600–2,400 sq ft (varies by model and porch/deck options).
      </p>
    </div>

    <hr />

    <div className="faq-item">
      <h4>How long does it take to manufacture and install 3/4 BHK models?</h4>
      <p>
        Factory production is usually ~60–90 days, with 3–6 weeks on-site
        (post-foundation) depending on complexity and access.
      </p>
    </div>

    <hr />

    <div className="faq-item">
      <h4>What’s included in the base scope?</h4>
      <p>
        LGSF structure, insulated wall/roof envelope, exterior cladding, roofing,
        doors/windows, internal walling, basic electricals, branded sanitary fittings.
      </p>
    </div>
    <hr/>

  </div>

</section>
<section className="faq-section">

  <div className="faq-content">

    <div className="faq-item">
      <h4>What’s typically excluded?</h4>
      <p>
        Civil foundation, site leveling, local approvals, external utility connections,
        GST, transportation & crane, landscaping/furniture (unless specified).
      </p>
    </div>

    <hr />

    <div className="faq-item">
      <h4>Which foundation is recommended for larger prefab homes?</h4>
      <p>
        RCC plinth/columns for level plots; elevated pedestals/piles for slopes or
        weak soils. Final design follows soil test and site survey.
      </p>
    </div>

    <hr />

    <div className="faq-item">
      <h4>Are these homes compliant with Indian building codes?</h4>
      <p>
        Yes—engineered for relevant IS wind/seismic loads. We provide structural
        drawings and specs to aid local approvals.
      </p>
    </div>

    <hr />

    <div className="faq-item">
      <h4>Can we customize layouts, facades and finishes?</h4>
      <p>
        Absolutely—room sizes, facades, cladding, roofing, flooring, kitchen/bath
        specs, decks/pergolas, skylights can be tailored to your brief.
      </p>
    </div>

    <hr />

    <div className="faq-item">
      <h4>How energy-efficient and durable are your 3 & 4 BHK prefab homes?</h4>
      <p>
        Our 3 & 4 BHK prefab homes are designed with an insulated envelope that
        enhances thermal and acoustic comfort in various climates. Detailed
        construction minimizes leakage and maintenance, ensuring durability
        and energy efficiency.
      </p>
    </div>
    <hr/>

  </div>

</section>
<section className="faq-section">

  <div className="faq-content">

    <div className="faq-item">
      <h4>Can we add a deck, verandah or future extension later?</h4>
      <p>
        Yes—plan modular bays for phased expansion (extra bedroom/office or larger
        living deck) with minimal disruption.
      </p>
    </div>

    <hr />

    <div className="faq-item">
      <h4>How is transport and lifting handled for bigger modules?</h4>
      <p>
        We survey approach roads/turning radius and plan crane/boom lifts if
        required—especially for hill/coastal or tight city sites.
      </p>
    </div>

    <hr />

    <div className="faq-item">
      <h4>What warranty and design life do your prefab homes come with?</h4>
      <p>
        We offer a 20-year warranty covering structure and leakage, and our prefab
        homes have a design life of over 50 years with regular maintenance.
      </p>
    </div>

    <hr />

    <div className="faq-item">
      <h4>What are the payment terms?</h4>
      <p>
        Milestone-based—booking, factory production, dispatch, installation.
        The exact schedule comes with your quotation.
      </p>
    </div>

    <hr />

    <div className="faq-item">
      <h4>Do you deliver pan-India?</h4>
      <p>
        Yes—Delhi NCR, Mumbai, Pune, Goa, Bangalore, Hyderabad, Chennai, Jaipur,
        Shimla, Coorg, Kolkata, Guwahati and more (subject to site access).
      </p>
    </div>

  </div>

</section>






    </main>
  )
}
