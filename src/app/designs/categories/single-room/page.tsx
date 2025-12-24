import "./page.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import singleroom from "../single-room/assets/singleroom.avif"
import modroomxl from "../single-room/assets/modroom-xl.jpg"
import modroomA from "../single-room/assets/modroom-a-frame.jpg"
import alpine from "../single-room/assets/alpinepod.jpg"
import bali from "../single-room/assets/bali.jpg"
import podA from "../single-room/assets/glamping-pod-a.jpg"
import podB from "../single-room/assets/glamping-pod-b.jpg"
import podC from "../single-room/assets/glamping-pod-c.jpg"
import podD from "../single-room/assets/glamping-pod-d.jpg"
import podE from "../single-room/assets/glamping-pod-e.jpg"
import twin from "../single-room/assets/twinroom.jpg"
import tree from "../single-room/assets/treehouse.jpg"
import timeIcon from "../single-room/assets/time.avif"
import flexibilityIcon from "../single-room/assets/flex.avif"
import sustainabilityIcon from "../single-room/assets/sust.avif"
import costIcon from "../single-room/assets/cost.avif"
import qualityIcon from "../single-room/assets/quality.avif"
import riskIcon from "../single-room/assets/risk.avif"
import systemIcon1 from "../single-room/assets/bulidinggrap.avif"
import configurationDiagram from "../single-room/assets/buildinggrap1.avif"
import productDistributionImg from "../single-room/assets/buildinggrap2.avif"
import partnerImage from "../single-room/assets/partenr.avif"
import resortImg from "../single-room/assets/resort.avif"
import partnerImg from "../single-room/assets/real-estate-partner.avif"
import outdoorFurnitureImg from "../single-room/assets/outdoor-furniture.avif"
import client from "../single-room/video/client.mp4"

const blogPosts = [
  {
    title: "Discovering Luxury Prefab Homes in India: Prefab Villas Explained",
    excerpt:
      "In recent years, the housing landscape in India has witnessed a remarkable transformation...",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    link: "/blog/luxury-prefab-homes-india",
  },
  {
    title: "Luxury Weekend Retreats with Modular Design",
    excerpt:
      "In recent years, the concept of weekend retreats has evolved significantly...",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1200&auto=format&fit=crop",
    link: "/blog/luxury-weekend-retreats",
  },
  {
    title: "Defining Luxury in Modular Home Living",
    excerpt:
      "In recent years, the concept of luxury in home living has evolved significantly...",
    image:
      "https://images.unsplash.com/photo-1599423300746-b62533397364?q=80&w=1200&auto=format&fit=crop",
    link: "/blog/defining-luxury-modular-homes",
  },
  {
    title: "Container Homes vs Prefab Modular Homes – Which Is Better?",
    excerpt:
      "Container homes have gained attention in India as an affordable and quick housing option...",
    image:
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=1200&auto=format&fit=crop",
    link: "/blog/container-vs-modular-homes",
  },
  {
    title: "Why Modular Services Are a Smart Choice",
    excerpt:
      "In today’s fast-paced world, the demand for efficient, cost-effective, and sustainable homes...",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1200&auto=format&fit=crop",
    link: "/blog/why-modular-homes",
  },
];

  const faqs = [
  {
  category: "3BHK",
  question: "What is the typical price range for a 3 BHK prefab home?",
  answer:
    "The price of a 3 BHK prefab home depends on built-up area, finishes, structural system, and site conditions. We provide a transparent BOQ and detailed quotation after understanding your requirements and location."
},
{
  category: "3BHK",
  question: "What is the standard size of a 3 BHK prefab home?",
  answer:
    "Most 3 BHK prefab homes range between 1,100 and 1,800 sq ft. Layouts can be optimized or expanded based on your lifestyle, plot size, and budget."
},
{
  category: "3BHK",
  question: "How long does it take to build and install a 3 BHK prefab home?",
  answer:
    "Factory manufacturing typically takes 60–90 days. On-site installation after foundation completion usually takes 3–6 weeks, depending on site access and complexity."
},
{
  category: "3BHK",
  question: "Is a 3 BHK prefab home suitable for permanent residence?",
  answer:
    "Yes. Our 3 BHK prefab homes are engineered for long-term residential use, with insulated walls, durable materials, and compliance with Indian building codes."
},
{
  category: "3BHK",
  question: "What is included in the base scope of a 3 BHK prefab home?",
  answer:
    "The base scope typically includes the structural frame, insulated wall and roof panels, external cladding, doors and windows, internal partitions, basic electrical wiring, plumbing provisions, and branded sanitary fittings."
},
{
  category: "3BHK",
  question: "What items are usually excluded from the base price?",
  answer:
    "Civil foundation, site leveling, local approvals, utility connections, GST, transportation and crane charges, landscaping, and furniture are usually excluded unless specified."
},
{
  category: "3BHK",
  question: "Can the layout and finishes of a 3 BHK prefab home be customized?",
  answer:
    "Absolutely. Room sizes, facades, cladding materials, roofing, flooring, kitchen and bathroom finishes, balconies, decks, and pergolas can all be customized."
},
{
  category: "3BHK",
  question: "Which foundation type is recommended for a 3 BHK prefab home?",
  answer:
    "RCC plinth or column foundations are recommended for level plots. For sloped or weak soil sites, pedestals or pile foundations may be used based on soil test reports."
},
{
  category: "3BHK",
  question: "Are 3 BHK prefab homes energy-efficient?",
  answer:
    "Yes. Insulated wall and roof systems provide good thermal and acoustic performance, reducing energy consumption and improving indoor comfort."
},
{
  category: "3BHK",
  question: "What warranty and lifespan do 3 BHK prefab homes have?",
  answer:
    "We offer a structural and leakage warranty of up to 20 years, with a design life exceeding 50 years when maintained as recommended."
}
,{
  category: "2BHK",
  question: "What is the typical price range for a 2 BHK prefab home?",
  answer:
    "Pricing depends on built-up area, specifications, finishes, and site conditions. Most 2 BHK prefab homes start from a competitive base and are quoted transparently with a detailed BOQ."
},
{
  category: "2BHK",
  question: "What size is a standard 2 BHK prefab home?",
  answer:
    "Typical 2 BHK prefab homes range from 800 to 1,200 sq ft, depending on layout, room sizes, and optional features such as decks or verandahs."
},
{
  category: "2BHK",
  question: "How long does it take to manufacture and install a 2 BHK unit?",
  answer:
    "Factory manufacturing usually takes 45–75 days. On-site installation after foundation is completed generally takes 2–4 weeks."
},
{
  category: "2BHK",
  question: "Are 2 BHK prefab homes suitable for permanent living?",
  answer:
    "Yes. Our 2 BHK prefab homes are engineered for long-term residential use, with insulated walls, durable finishes, and compliance with Indian building codes."
},{
  category: "1BHK",
  question: "Who are 1 BHK prefab homes best suited for?",
  answer:
    "1 BHK prefab homes are ideal for farmhouses, resorts, rental units, senior living, staff housing, and guest cottages."
},
{
  category: "1BHK",
  question: "What is the size range of a 1 BHK prefab home?",
  answer:
    "Most 1 BHK prefab homes range from 400 to 700 sq ft, with efficient layouts that maximize usable space."
},
{
  category: "1BHK",
  question: "Can a 1 BHK unit be expanded later?",
  answer:
    "Yes. Modular planning allows future expansion such as adding a bedroom, living space, or deck with minimal disruption."
},
{
  category: "1BHK",
  question: "Are 1 BHK prefab homes energy efficient?",
  answer:
    "Yes. Insulated panels, controlled manufacturing, and precision installation result in good thermal performance and reduced energy consumption."
},
{
  category: "General",
  question: "Are prefab homes durable in Indian weather conditions?",
  answer:
    "Yes. Our prefab homes are engineered for Indian climatic conditions, including heat, monsoon, coastal environments, and seismic zones."
},
{
  category: "General",
  question: "Do prefab homes require special maintenance?",
  answer:
    "Maintenance requirements are similar to conventional homes. Periodic checks of sealants, finishes, and services ensure long-term performance."
},
{
  category: "General",
  question: "Can prefab homes be customized?",
  answer:
    "Absolutely. Layouts, facades, cladding, roofing, finishes, kitchens, bathrooms, and outdoor spaces can all be customized."
},
{
  category: "General",
  question: "What approvals are required for prefab homes?",
  answer:
    "Local building approvals depend on location and land-use rules. We provide drawings and technical documentation to support approvals."
},
{
  category: "General",
  question: "What warranty do you offer?",
  answer:
    "We provide a structural and leakage warranty, along with defined product warranties for fixtures and finishes. Exact terms are shared with the quotation."
}
 ];
export default function SingleRoomPage() {
     const [activeTab, setActiveTab] = useState("3BHK");
     const [openIndex, setOpenIndex] = useState(null);
   
     const filteredFaqs = faqs.filter(
       (faq) => faq.category === activeTab
     );
  return (
    <main>
      <section className="single-room-hero">
        {/* IMAGE */}
        <img
          src={singleroom}
          alt="Single Room Prefab Modular Cottages"
          className="single-room-hero-img"
        />

        {/* OVERLAY CONTENT */}
        <div className="single-room-overlay">
          <h1 className="single-room-title">
            Single Room Prefab <br />
            Modular Cottages
          </h1>
        </div>
      </section>
    <section className="single-room-content">
  <div className="single-room-content-wrapper">
    <p>
      Our single room prefab cottages are specially designed for resorts,
      boutique hotels, farm stays, and glamping sites that want to offer
      guests a private, cozy, and eco-friendly stay experience. Each cottage
      is thoughtfully planned with a spacious bedroom, attached bathroom,
      and optional veranda or sit-out, making it ideal for luxury stays or
      budget-friendly accommodations.
    </p>

    <p>
      Built with advanced prefab modular technology, these units can be
      installed within 30–60 days, helping resorts expand quickly without
      construction delays. Fully customizable in size, layout, and finishes,
      our single room cottages can be tailored to match your brand’s theme —
      from rustic wooden cabins to modern minimalist designs.
    </p>

    <p>
      With a 20-year warranty, superior insulation, and sustainable materials,
      Loom Crafts ensures durability, low maintenance, and year-round comfort
      for your guests. Perfect for hotels and resorts looking to add capacity
      or create themed accommodations, our single room prefab cottages are a
      smart investment in hospitality growth.
    </p>
  </div>
</section>

<section className="single-room-section">
  {/* Header */}
  <div className="single-room-header">
    Single Room designs
  </div>

  {/* Image Grid */}
  <div className="single-room-grid">

    {/* Card 1 */}
    <Link to="/modroom-xl" className="single-room-card">
      <div className="single-room-img">
        <img src={modroomxl} alt="ModRoom XL" />
      </div>
      <div className="single-room-img-text">
        ModRoom XL
      </div>
    </Link>

    {/* Card 2 */}
    <Link to="/modroom-a-frame" className="single-room-card">
      <div className="single-room-img">
        <img src={modroomA} alt="ModRoom A Frame" />
      </div>
      <div className="single-room-img-text">
        ModRoom A Frame
      </div>
    </Link>

    {/* Card 3 */}
    <Link to="/alpinepod" className="single-room-card">
      <div className="single-room-img">
        <img src={alpine} alt="AlpinePod" />
      </div>
      <div className="single-room-img-text">
        AlpinePod
      </div>
    </Link>

  </div>
</section>
<section className="glamping-section">

  <div className="glamping-grid">

    {/* Card 1 */}
    <Link to="/bali" className="glamping-link">
      <div className="glamping-card">
        <img src={bali} alt="Bali" />
        <div className="glamping-caption">Bali</div>
      </div>
    </Link>

    {/* Card 2 */}
    <Link to="/glamping-pod-a" className="glamping-link">
      <div className="glamping-card">
        <img src={podA} alt="Glamping Pod A" />
        <div className="glamping-caption">Glamping Pod A</div>
      </div>
    </Link>

    {/* Card 3 */}
    <Link to="/glamping-pod-b" className="glamping-link">
      <div className="glamping-card">
        <img src={podB} alt="Glamping Pod B" />
        <div className="glamping-caption">Glamping Pod B</div>
      </div>
    </Link>

  </div>
</section>


{/* ================= GLAMPING SECTION 2 ================= */}
<section className="glamping-section">

  <div className="glamping-grid">

    {/* Card 4 */}
    <Link to="/glamping-pod-c" className="glamping-link">
      <div className="glamping-card">
        <img src={podC} alt="Glamping Pod C" />
        <div className="glamping-caption">Glamping Pod C</div>
      </div>
    </Link>

    {/* Card 5 */}
    <Link to="/glamping-pod-d" className="glamping-link">
      <div className="glamping-card">
        <img src={podD} alt="Glamping Pod D" />
        <div className="glamping-caption">Glamping Pod D</div>
      </div>
    </Link>

    {/* Card 6 */}
    <Link to="/glamping-pod-e" className="glamping-link">
      <div className="glamping-card">
        <img src={podE} alt="Glamping Pod E" />
        <div className="glamping-caption">Glamping Pod E</div>
      </div>
    </Link>

  </div>
</section>


{/* ================= SINGLE ROOM SECTION ================= */}
<section className="single-room-section">

  <div className="single-room-grid two-col">

    {/* Tree House */}
    <Link to="/tree-house" className="single-room-link">
      <div className="single-room-card">
        <img src={tree} alt="Tree House" />
        <div className="single-room-img-text">Tree House</div>
      </div>
    </Link>

    {/* Twin Room */}
    <Link to="/twin-room" className="single-room-link">
      <div className="single-room-card">
        <img src={twin} alt="Twin Room" />
        <div className="single-room-img-text">Twin Room</div>
      </div>
    </Link>

  </div>
</section>
<section className="features-section">
  {/* Header */}
  <div className="features-header">
    features
  </div>

  {/* Content */}
  <div className="features-container">

    {/* Feature 1 */}
    <div className="feature-box">
      <img src={timeIcon} alt="time effectiveness" />
      <h4>time-effectiveness</h4>
      <p>
        80%–90% of the construction is completed inside a factory, which
        mitigates the risk of weather delays, allowing projects to be
        completed in half the time of traditional construction.
      </p>
    </div>

    {/* Feature 2 */}
    <div className="feature-box">
      <img src={flexibilityIcon} alt="flexibility" />
      <h4>flexibility</h4>
      <p>
        Flexibility and relocatability of modular components add to the
        cost-effectiveness over time. Their durable, secure and relocatable
        characteristics make them ideal for both temporary and permanent
        applications that will meet the requirements of any industry.
      </p>
    </div>

    {/* Feature 3 */}
    <div className="feature-box">
      <img src={sustainabilityIcon} alt="sustainability" />
      <h4>sustainability</h4>
      <p>
        The fully controlled fabrication process inside the factory generates
        less waste, creates fewer site disturbances and allows for tighter
        construction.
      </p>
    </div>

    {/* Feature 4 */}
    <div className="feature-box">
      <img src={costIcon} alt="cost effectiveness" />
      <h4>cost-effectiveness</h4>
      <p>
        Because construction of modular buildings can occur simultaneously
        with the site and foundation work, projects are more cost-effective
        than traditional construction.
      </p>
    </div>

    {/* Feature 5 */}
    <div className="feature-box">
      <img src={qualityIcon} alt="quality" />
      <h4>quality</h4>
      <p>
        Loom Crafts utilizes state-of-the-art facilities that integrate best
        practices in design and workflow. Modular buildings are required to
        meet the same building codes as traditional construction.
      </p>
    </div>

    {/* Feature 6 */}
    <div className="feature-box">
      <img src={riskIcon} alt="risk reduction" />
      <h4>risk reduction</h4>
      <p>
        The indoor construction environment reduces the risks of accidents and
        related liabilities for workers.
      </p>
    </div>

  </div>
</section>
<section className="building-system-section">
  <div className="building-system-wrapper">

    {/* TOP BLOCK */}
    <div className="building-system-row">
      <div className="building-system-visuals large">
       <img src={systemIcon1} alt="building configuration" />
      </div>

      <div className="building-system-text">
        <h3>BUILDING SYSTEMS</h3>
        <p>
          <strong>LOOM CRAFTS</strong> uses the best dry technologies, already tested
          and available on the market, to design modular buildings with
          <strong> standard components</strong>. The structural components of
          the floor, wall and roof are totally prefabricated by Loom Crafts as
          we are experts in the processing, with numerically controlled
          machines, and <strong>assembly of the materials</strong>.
        </p>
      </div>
    </div>

    {/* BOTTOM BLOCK */}
    <div className="building-system-row">
      <div className="building-system-visuals large">
        <img src={configurationDiagram} alt="building configuration" />
      </div>

      <div className="building-system-text">
        <h3>THE BUILDING’S CONFIGURATION</h3>
        <p>
          <strong>LOOM CRAFTS</strong> promotes modularity in the construction
          sector: buildings will be no longer designed, but
          <strong> configured with standard components</strong>, that are
          produced in the factory. The shape, the function and every surface,
          internal and external, are <strong>customizable</strong>: there are
          no limits to the imagination!
        </p>
      </div>
    </div>

  </div>
</section>
<section className="product-distribution-section">
  <div className="product-distribution-wrapper">

    <div className="product-distribution-row">
      {/* LEFT – DIAGRAM */}
      <div className="product-distribution-visual">
        <img
          src={productDistributionImg}
          alt="Prefab product distribution"
        />
      </div>

      {/* RIGHT – TEXT */}
      <div className="product-distribution-text">
        <h3>PRODUCT DISTRIBUTION</h3>
        <p>
          Any <strong>prefab component</strong> is delivered directly to the
          construction site and <strong>installed rapidly</strong>; thanks to
          an <strong>error-proof joint systems</strong> and mechanical
          fastenings. It is essential to involve any specialized actor, in order
          to guarantee <strong>environmentally friendly</strong> products,
          quick mounting, <strong>design</strong> and
          <strong> high quality buildings</strong>.
        </p>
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
      <textarea placeholder="Kindly tell us more about your requirements"></textarea>
    </div>

    <button type="submit" className="contact-submit">
      Submit
    </button>

  </form>
</section>
<section className="contact-info-section">

  <Link to="/contact" className="contact-main-link">
    Like to discuss more ? Tell us your requirements →
  </Link>

  <p className="contact-subtext">
    We do projects all over the country, contact us today for more information
  </p>

  <p className="contact-line">
    Call / Whatsapp:
    <a href="tel:+918448440556"> +91 84484 40556</a>
    &nbsp;|&nbsp;
    Email:
    <a href="mailto:info@loomcrafts.com"> info@loomcrafts.com</a>
  </p>

  <div className="contact-b2b">
    <p className="contact-b2b-title">
      B2B / Architects / Designers / Projects:
    </p>

    <p>
      Mr Rahul Jindal:
      <a href="tel:+919871122239"> +91 98711 22239</a>
      &nbsp;|&nbsp;
      <a href="mailto:rahul@loomcrafts.com">rahul@loomcrafts.com</a>
    </p>

    <p>
      Ms Parul Jindal:
      <a href="tel:+919920386064"> +91 99203 86064</a>
      &nbsp;|&nbsp;
      <a href="mailto:parul@loomcrafts.com">parul@loomcrafts.com</a>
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
    <a href="#" className="social insta">in</a>
    <a href="#" className="social fb">f</a>
    <a href="#" className="social linkedin">in</a>
    <a href="#" className="social youtube">▶</a>
  </div>

</section>
<section className="partner-section">
  {/* Top Header */}
  <div className="partner-header">
    Partner with us
  </div>

  {/* Banner as Link */}
  <Link to="/partner-with-us" className="partner-banner">
    <img
      src={partnerImage}
      alt="Become a City Franchise Partner"
      className="partner-img"
    />
  </Link>
</section>
<section className="partner-text-section">
  <div className="partner-text-wrapper">

    <h2 className="partner-title">
      Partner with Loom Crafts – Redefining the Future of Living
    </h2>

    <p className="partner-description">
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
<section className="resort-development-section">
  {/* Header */}
  <div className="resort-header">
    Resort Development Services
  </div>

  {/* IMAGE + CONTENT */}
  <div
    className="resort-content"
    style={{ backgroundImage: `url(${resortImg})` }}
  >
    {/* White Text Box */}
    <div className="resort-text-box">
      <h3 className="resort-title">
        Resort Development Services, right from planning till final handover
      </h3>

      <p className="resort-description">
        Want to build your own resort? We’ll take care of everything—from
        design to handover. We transform your glamorous natural location into
        an attractive tourism destination and guide you on your way from
        start to finish.
      </p>

      {/* BUTTON AS LINK */}
      <Link to="/resort-development-services" className="resort-btn-link">
        <span className="resort-btn">
          More Information
          <span className="resort-btn-icon">↓</span>
        </span>
      </Link>
    </div>
  </div>
</section>
<section className="partner-section">
  {/* Header */}
  <div className="partner-header">
    Partner With Us – Real Estate Developers
  </div>

  {/* Image Area */}
  <div
    className="partner-content"
    style={{ backgroundImage: `url(${partnerImg})` }}
  >
    {/* White Content Box */}
    <div className="partner-box">
      <h3 className="partner-title">
        Collaboration Opportunity for Real Estate Developers & Builders Across India
      </h3>

      <p className="partner-text">
        We are inviting visionary real estate developers and builders who are
        into the development of farmhouses, holiday homes, and weekend retreats
        to collaborate with Loom Crafts, India’s leading name in prefab modular
        homes and cottages.
      </p>

      {/* BUTTON AS LINK */}
      <Link to="/partner-with-us" className="partner-btn-link">
        <span className="partner-btn">
          More Information
          <span className="partner-btn-icon">↓</span>
        </span>
      </Link>
    </div>
  </div>
</section>
<section className="also-check-section">
  {/* Header */}
  <div className="also-check-header">
    also check
  </div>

  {/* Image Background */}
  <div
    className="also-check-content"
    style={{ backgroundImage: `url(${outdoorFurnitureImg})` }}
  >
    {/* White Content Box */}
    <div className="also-check-box">
      <h3 className="also-check-title">
        Loom Crafts <br /> Outdoor Furniture
      </h3>

      <p className="also-check-text">
        Experience luxury and comfort with Loom Crafts' outdoor furniture,
        designed for all-weather durability and sophistication. As India’s
        largest manufacturer, we create beautiful, handcrafted pieces perfect
        for hotels, resorts, and homes. Our collection includes loungers,
        daybeds, dining sets, and sofas, ensuring timeless elegance for any
        outdoor space.
      </p>

      {/* BUTTON AS LINK */}
      <Link to="/outdoor-furniture" className="also-check-btn-link">
        <span className="also-check-btn">
          More Information
          <span className="also-check-btn-icon">↓</span>
        </span>
      </Link>
    </div>
  </div>
</section>
 <section className="faq-section">
      {/* Header */}
      <div className="faq-header">FAQ</div>

      {/* Tabs */}
      <div className="faq-tabs">
        {["3BHK", "2BHK", "1BHK", "General"].map((tab) => (
          <span
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => {
              setActiveTab(tab);
              setOpenIndex(null); // reset accordion
            }}
          >
            {tab}
          </span>
        ))}
      </div>

      {/* FAQ List */}
      <div className="faq-list">
        {filteredFaqs.map((faq, index) => (
          <div key={index} className="faq-item">
            {/* Number */}
            <div className="faq-number">
              {String(index + 1).padStart(2, "0")}
            </div>

            {/* Content */}
            <div className="faq-content">
              <div
                className="faq-question"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              >
                <h4>{faq.question}</h4>
              </div>

              {openIndex === index && (
                <p className="faq-answer">{faq.answer}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
<section className="testimonials-section">

  {/* Header */}
  <div className="testimonials-header">
    Testimonials
  </div>

  {/* Content */}
  <div className="testimonials-content">

   {/* Video */}
<div className="testimonial-video">
  <video
    className="testimonial-video-player"
    src={client}   // import your .mp4 file
    controls
    playsInline
    preload="metadata"
 // optional thumbnail image
  >
    Your browser does not support the video tag.
  </video>
</div>


    {/* Text */}
    <div className="testimonial-text">
      <p>
        Take a look at this beautiful <strong>4BHK Double A-Frame</strong>
        cottage we built for <em>Mrs. Kavita Taneja</em> in Nagpur!
      </p>

      <p>
        She shares her honest review & a walkthrough of her stunning
        modular home.
      </p>
    </div>

  </div>

</section>
<section className="media-strip">

  <a
    href=""
    target="_blank"
    rel="noopener noreferrer"
    className="media-card"
  >
    <span className="play-icon">▶</span>
  </a>

  <a
    href=""
    target="_blank"
    rel="noopener noreferrer"
    className="media-card"
  >
    <span className="play-icon">▶</span>
  </a>

  <a
    href=""
    target="_blank"
    rel="noopener noreferrer"
    className="media-card"
  >
    <span className="play-icon">▶</span>
  </a>

  <a
    href=""
    target="_blank"
    rel="noopener noreferrer"
    className="media-card"
  >
    <span className="play-icon">▶</span>
  </a>

  <a
    href=""
    target="_blank"
    rel="noopener noreferrer"
    className="media-card"
  >
    <span className="play-icon">▶</span>
  </a>

</section>
   <section className="blog-section">
      <div className="blog-header">Blog Posts</div>

      <div className="blog-slider">
        {blogPosts.map((post, index) => (
          <a href={post.link} key={index} className="blog-card">
            <img src={post.image} alt={post.title} />
            <div className="blog-content">
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
<section className="single-room-content">
  <p>
    For the growing glamping and eco-tourism market, we offer single room prefab
    cottages, glamping pods, tree houses, and cabins-on-wheels, starting at just
    ₹7.25 lakh. Our range includes the ModRoom A-Frame (₹7.25–11 lakh),
    Alpine Pod (₹7.75–14.50 lakh), Bali Cottage (₹12.75–20.10 lakh),
    Glamping Pods A–E (₹7.95–12.85 lakh), Twin Room Cottage (₹19.40 lakh),
    and Tree House (₹14.36 lakh). These compact modular homes are designed
    for resorts, homestays, eco-retreats, and farm plots, where clients want
    affordable, quick-install, and stylish living spaces.
    <br /><br />
    With production timelines of just 45 days, our single-room modular cottages
    are popular in resorts in Goa, Kerala, Coorg, Shimla, Manali, Rishikesh,
    and Lonavala, as well as farmhouses and plots in Delhi NCR, Gurgaon, Noida,
    Pune, Hyderabad, Chennai, Guwahati, and Raipur. Built with the same light
    gauge steel technology, insulation, and premium finishes, these prefab pods
    are durable, weatherproof, eco-friendly, and backed by our 20-year warranty.
    Whether you want a glamping pod for a resort, a tree house for adventure
    stays, or a single-room readymade cottage for your farmhouse, Loom Crafts
    provides India’s most diverse range of single room prefab homes and
    glamping solutions.
  </p>
</section>




    </main>
  );
}
