import React from 'react'
import { Link } from "react-router-dom"
import Hero from "../../components/home/Hero"
import Stats from '../../components/home/Stats';
import CallbackForm from "../../components/home/CallbackFrom"
import { useState, useRef, useEffect } from "react";


import aFrame from "../../assets/A-frame.jpg"
import aFrame2 from "../../assets/A-frame2.jpg"
import alpinevilla from "../../assets/Alpinevilla.jpg"
import barnHouse from "../../assets/BarnHouse.jpg"
import cabana from "../../assets/Cabana.jpg"
import cabanaB from "../../assets/Cabana-B.jpg"
import concept from "../../assets/concept.jpg"
import modAlpine from "../../assets/ModAlpine.jpg"
import saltBox from "../../assets/SaltBox.jpg"
//2bhk images are reusing 1bhk images for now
import bhk1 from "../../assets/2bhk1.jpg"
import bhk2 from "../../assets/2bhk2.jpg"
import bhk3 from "../../assets/2bhk3.jpg"
import bhk4 from "../../assets/2bhk4.jpg"
import bhk5 from "../../assets/2bhk5.jpg"
import bhk6 from "../../assets/2bhk6.jpg"
import bhk7 from "../../assets/2bhk7.jpg"
import bhk8 from "../../assets/2bhk8.jpg"
import bhk9 from "../../assets/2bhk9.jpg"
import bhk10 from "../../assets/2bhk10.jpg"
import bhk11 from "../../assets/2bhk11.jpg"
//3bhk images are reusing 2bhk images for now
import bhk12 from "../../assets/3bhk1.jpg"
import bhk22 from "../../assets/3bhk2.jpg"
import bhk33 from "../../assets/3bhk3.jpg"
import bhk44 from "../../assets/3bhk4.jpg"
import bhk55 from "../../assets/3bhk5.jpg"
import bhk66 from "../../assets/3bhk6.jpg"
//studio cottages
import sc1 from "../../assets/sc1.jpg"
import sc2 from "../../assets/sc2.jpg"
import sc3 from "../../assets/sc3.jpg"
import sc4 from "../../assets/sc4.jpg"
//Single Room Cottages
import sr1 from "../../assets/sr1.jpg"
import sr2 from "../../assets/sr2.jpg"
import sr3 from "../../assets/sr3.jpg"
import sr4 from "../../assets/sr4.jpg"
import sr5 from "../../assets/sr5.jpg"
import sr6 from "../../assets/sr6.jpg"
import sr7 from "../../assets/sr7.jpg"
import sr8 from "../../assets/sr8.jpg"
import sr9 from "../../assets/sr9.jpg"
import sr10 from "../../assets/sr10.jpg"
import sr11 from "../../assets/sr11.jpg"
import sr12 from "../../assets/sr12.jpg"
//imgae imports for ecoease section
import ecoeaseLogo from "../../assets/ecoease.avif"
import ecoeasebuilt from "../../assets/ecoeasebuilt.avif"
import EcoEaselist from "../../assets/EcoEaselist.png"
import bathroomBg from "../../assets/bathroompods.avif"
// image features section 
import time from "../../assets/time.avif"
import flex from "../../assets/flex.avif"
import sust from "../../assets/sust.avif"
import cost from "../../assets/cost.avif"
import icon from "../../assets/icon4.avif"
import risk from "../../assets/risk.avif"
//image technology section
import buildsystem from "../../assets/buildsystem.avif"
import buildsystem2 from "../../assets/buildsystem2.avif"
import buildsystem3 from "../../assets/buildsystem3.avif"
//contact
import insta from "../../assets/insta.avif"
import facebook from "../../assets/facebook.avif"
import linkedin from "../../assets/linkedin.avif"
import youtube from "../../assets/youtube.avif"
//resort section
import resortbg from "../../assets/topview.avif"
import partnerwithus2 from "../../assets/partnerwithus2.avif"
import alsocheck from "../../assets/alsocheck.avif"
// import lady from "../../assets/lady.mp4"


import { lazy, Suspense } from "react"
const sections = [
  {
    title: "1 BHK designs",
    items: [
      {
        slug: "a-frame-1bhk",
        title: "A-Frame 1 BHK design 2",
        image: aFrame,
        price: "₹ 47,30,000",
      },
      {
        slug: "a-frame-2-1bhk", title: "A-Frame 1 BHK design 2", image: aFrame2,
        price: "₹ 47,30,000",
      },
      {
        slug: "alpinevilla-1bhk", title: "Alpinevilla 1 BHK", image: alpinevilla,
        price: "₹ 47,30,000",
      },
      {
        slug: "barnhouse-1bhk", title: "BarnHouse 1 BHK", image: barnHouse,
        price: "₹ 47,30,000",
      },
      {
        slug: "cabana-b-1bhk", title: "Cabana-B 1 BHK", image: cabanaB,
        price: "₹ 47,30,000",
      },
      {
        slug: "cabana-a-1bhk", title: "Cabana-A 1 BHK", image: cabana,
        price: "₹ 47,30,000",
      },
      {
        slug: "concept-1bhk", title: "Concept 1 BHK", image: concept,
        price: "₹ 47,30,000",
      },
      {
        slug: "mod-alpine-1bhk", title: "ModAlpine 1 BHK", image: modAlpine,
        price: "₹ 47,30,000",
      },
      {
        slug: "saltbox-1bhk", title: "SaltBox 1 BHK", image: saltBox,
        price: "₹ 47,30,000",
      },
    ],
  },
  {
    title: "2 BHK designs",
    items: [
      { slug: "A-Frame 2BHK Modular Home", title: "A-Frame 2BHK Modular Cottage by Pre Fab Home", price: "₹ 47,30,000", image: bhk1, },
      { slug: "A-Frame 2BHK Design 2", title: "A-Frame 2BHK Design 2 Modular Cottage by Loom Craft", price: "₹ 37,30,000", image: bhk2, },
      { slug: "vista-2bhk", title: "Vista 2BHK Modular Cottage by Pre Fab Home", price: "₹ 36,61,000", image: bhk3, },
      { slug: "aurora-2bhk", title: "Aurora 2BHK Modular Cottage by Pre Fab Home", price: "₹ 40,65,000", image: bhk4, },
      { slug: "alpinevilla-2bhk", title: "AlpineVilla 2BHK Modular Cottage by Pre Fab Home", price: "₹ 31,38,000", image: bhk5, },
      { slug: "cabana-a-2bhk", title: "Cabana 'A' 2BHK Modular Cottage by Pre Fab Home", price: "₹ 31,90,000", image: bhk6, },
      { slug: "mod-alpine-2bhk", title: "ModAlpine 2BHK Modular Cottage by Pre Fab Home", price: "₹ 23,50,000", image: bhk7, },
      { slug: "pod-villa-2bhk", title: "PodVilla 2BHK Modular Cottage by Pre Fab Home", price: "₹ 27,30,000", image: bhk8, },
      { slug: "concept-2bhk", title: "Concept Home 2BHK Modular Cottage by Pre Fab Home", price: "₹ 31,86,000", image: bhk9, },
      { slug: "modroom-xl-2bhk", title: "ModRoom XL 2BHK Modular Cottage by Pre Fab Home", price: "₹ 38,30,000", image: bhk10, },
      { slug: "barnhouse-2bhk", title: "BarnHouse 2BHK Modular Cottage by Pre Fab Home", price: "₹  37,85,000", image: bhk11, },
    ],
  },
  {
    title: "3/4 BHK designs",
    items: [
      { slug: "double-a-frame-3-4-bhk", title: "Double A-Frame 3/4 BHK Prefab Modular Cottage by Lo", price: "₹ 65,40,000", image: bhk12, },
      { slug: "a-frame-3bhk", title: "A-Frame 3 BHK Prefab Modular Cottage by Pre Fab Home", price: "₹ 53,20,000", image: bhk22, },
      { slug: "barnhouse-3bhk", title: "BarnHouse 3 BHK Prefab Modular Cottage by Loom Craf", price: "₹ 41,60,000", image: bhk33, },
      { slug: "mod-alpine-3bhk", title: "ModAlpine 3 BHK Prefab Modular Cottage by Loom Craf", price: "₹ 41,65,000", image: bhk44, },
      { slug: "concept-3bhk", title: "Concept Home 3 BHK Prefab Modular Cottage by Loom ", price: "₹ 42,65,000", image: bhk55, },
      { slug: "cabana-a-3bhk", title: "Cabana 'A' 3 BHK Prefab Modular Cottage by Loom Craf", price: "₹ 56,75,000", image: bhk66, },
    ],
  },
  {
    title: "Studio Cottages",
    items: [
      { slug: "modroom-xl-loft", title: "ModRoom XL Loft", image: sc1, },
      { slug: "modroom-xl-double", title: "ModRoom XL Double", image: sc2, },
      { slug: "smart-house-a1", title: "Smart House A1", image: sc3, },
      { slug: "smart-house-double-a4", title: "Smart House Double A4", image: sc4, },
    ],
  },

  {
    title: "Single Room Cottages",
    items: [
      { slug: "modroom-xl", title: "ModRoom XL", image: sr1, },
      { slug: "modroom-a-frame", title: "ModRoom A Frame", image: sr2, },
      { slug: "alpinepod", title: "AlpinePod", image: sr3, },
      { slug: "bali", title: "Bali", image: sr4, },
      { slug: "glamping-pod-a", title: "Glamping Pod A", image: sr5, },
      { slug: "glamping-pod-b", title: "Glamping Pod B", image: sr6, },
      { slug: "glamping-pod-c", title: "Glamping Pod C", image: sr7, },
      { slug: "glamping-pod-d", title: "Glamping Pod D", image: sr8, },
      { slug: "glamping-pod-e", title: "Glamping Pod E", image: sr9, },
      { slug: "glamping-pod-f", title: "Glamping Pod F", image: sr10, },
      { slug: "glamping-pod-g", title: "Glamping Pod G", image: sr12, },
    ],
  },

]


const features = [
  {
    icon: time,
    title: "time-effectiveness",
    desc: `80%–90% of the construction is completed inside a factory, 
    mitigating weather delays and allowing projects to be completed 
    in half the time of traditional construction.`,
  },
  {
    icon: flex,
    title: "flexibility",
    desc: `Flexibility and relocatability of modular components add to 
    cost-effectiveness. Ideal for both temporary and permanent 
    applications across industries.`,
  },
  {
    icon: sust,
    title: "sustainability",
    desc: `Controlled factory fabrication generates less waste, fewer 
    site disturbances, and enables tighter, greener construction.`,
  },
  {
    icon: cost,
    title: "cost-effectiveness",
    desc: `Simultaneous construction and foundation work reduces overall 
    project timelines and minimizes unexpected expenses.`,
  },
  {
    icon: icon,
    title: "quality",
    desc: `State-of-the-art facilities integrate best practices in design 
    and workflow, ensuring consistent premium-quality output.`,
  },
  {
    icon: risk,
    title: "risk reduction",
    desc: `Indoor construction environments reduce accidents and lower 
    liabilities for workers and stakeholders.`,
  },
];

const BLOGS_PER_PAGE = 5;

const blogPosts = Array.from({ length: 17 }).map((_, i) => ({
  id: i + 1,
  title: `Prefab Modular Homes Article ${i + 1}`,
  desc:
    "Prefab modular homes are redefining modern living with speed, sustainability, and smart design across India.",
  image: i % 2 === 0 ? aFrame : alpinevilla,
  link: `/blog/article-${i + 1}`,
}));

export default function AboutPage() {
  const [page, setPage] = useState(1);
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const thumbnailRef = useRef<HTMLDivElement | null>(null);
  const savedScroll = useRef<number>(0);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  // focus the close button when modal opens for accessibility
  useEffect(() => {
    if (showVideo) closeBtnRef.current?.focus();
  }, [showVideo]);

  const openVideo = async () => {
    // save scroll and lock background scroll
    savedScroll.current = window.scrollY || 0;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${savedScroll.current}px`;

    setShowVideo(true);

    // play video after modal painted
    setTimeout(async () => {
      try {
        const v = videoRef.current;
        if (v) await v.play();
      } catch (e) {
        // ignore play errors
      }
    }, 50);
  };

  const closeVideo = async () => {
    try {
      const v = videoRef.current;
      if (v) v.pause();
    } catch (e) { }

    // restore scroll and unlock
    document.body.style.position = '';
    document.body.style.top = '';

    setShowVideo(false);

    // restore scroll position and focus thumbnail
    window.scrollTo(0, savedScroll.current || 0);
    if (thumbnailRef.current) {
      thumbnailRef.current.focus({ preventScroll: true });
      thumbnailRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // close on Escape while modal is open
  useEffect(() => {
    if (!showVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVideo();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showVideo]);

  // cleanup in case component unmounts while modal locked
  useEffect(() => {
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
    };
  }, []);

  const totalPages = Math.ceil(blogPosts.length / BLOGS_PER_PAGE);

  const visibleBlogs = blogPosts.slice(
    (page - 1) * BLOGS_PER_PAGE,
    page * BLOGS_PER_PAGE
  );

  return (<>
    <Hero />
    <Stats />
    <CallbackForm />

    <section className="design-preview-page">
      {/* EXISTING DESIGN SECTIONS */}
      {sections.map((section, idx) => (
        <div key={idx} className="design-section">
          <div className="design-section-header">
            <h2>{section.title}</h2>
          </div>

          <div className="design-grid">
            {section.items.map((item, index) => {
              if (!item.slug) {
                return (
                  <div key={index} className="design-card">
                    <div className="design-image">
                      <img src={item.image} alt={item.title} />
                    </div>
                    <div className="design-info">
                      <h3>{item.title}</h3>
                      {item.price && <p className="price">Starting from {item.price}</p>}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={index}
                  to={`/designs/${item.slug}`}
                  className="design-card"
                >
                  <div className="design-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="design-info">
                    <h3>{item.title}</h3>
                    {item.price && <p className="price">Starting from {item.price}</p>}
                  </div>
                </Link>
              );
            })}

          </div>
        </div>
      ))}

      {/* 🔥 ECOEASE SECTION – APPENDED */}
      <section className="ecoease-section">
        <div className="ecoease-title-bar">
          <h2>EcoEase – Affordable Cottage</h2>
        </div>

        <div className="ecoease-content">
          <img
            src={ecoeaseLogo}
            alt="EcoEase Logo"
            className="ecoease-logo"
          />

          <h3>
            Launching Our Most Affordable Resort Cabin Yet – EcoEase by Loom Crafts!
          </h3>

          <p className="ecoease-intro">
            We're proud to unveil the EcoEase Cabin – a 320 sq. ft. fully built
            resort unit designed for fast, efficient, and stylish hospitality
            development.
          </p>

          <ul className="ecoease-list">
            <li>
              <span className="check">✔</span>
              Starts at just ₹8 Lakhs (GST & transport extra) – for the *bare shell unit without furniture or appliances.
            </li>
            <li>
              <span className="check">✔</span>
              ₹10 Lakhs (GST & transport extra) – for a completely ready-to-use cabin, including furniture, fixtures, and in-room amenities.
            </li>
            <li>
              <span className="check">✔</span>
              ZERO civil work needed – No plinth required! We install it directly on precast RCC blocks, which we provide.
            </li>
          </ul>

          <div className="ecoease-notes">
            <p>📦 Delivered ready-to-install</p>
            <p>🛠 Setup in just 2 days on site</p>
            <p>🌿 Ideal for resorts, glamping & homestays</p>
          </div>
          <div>
            <img src={ecoeasebuilt} alt="EcoEase Cabin Built Unit" className="ecoease-built-image" />
          </div>
          <div className="ecoease-illustration">
            <img src={EcoEaselist} alt="EcoEase Cabin Illustration" />
          </div>
          <button className="downloadbutton">Download Catalog</button>
        </div>
      </section>
      <section className="bathroom-hero">
        {/* TOP BLACK BAR */}
        <div className="bathroom-hero-header">
          <h2>bathroom pods</h2>
        </div>

        {/* BACKGROUND IMAGE */}
        <div
          className="bathroom-hero-bg"
          style={{ backgroundImage: `url(${bathroomBg})` }}
        >
          <div className="bathroom-hero-overlay">
            <h1 className="bathroom-title">
              modular prefab <br /> bathroom pods
            </h1>
            <div className="bathroom-cta">
              <button className="btn-outline">More Information ⬇ </button>
            </div>
          </div>
        </div>
      </section>
      {/* ================= TECHNOLOGY & DESIGN ================= */}
      <section className="tech-section">

        {/* TITLE BAR */}
        <div className="tech-header">
          <h2>technology & design</h2>
        </div>

        {/* BUILDING SYSTEMS */}
        <div className="tech-block">
          <div className="tech-left ">
            <img src={buildsystem} alt="Building Systems" className="single-img" />
          </div>

          <div className="tech-right">
            <h3>BUILDING SYSTEMS</h3>
            <p>
              <strong>LOOM CRAFTS</strong> uses the best <strong>dry technologies</strong>,
              already tested and available on the market, to design modular buildings
              with <strong>standard components</strong>.
            </p>
            <p>
              Structural components of the floor, wall and roof are totally
              prefabricated using numerically controlled machines and
              <strong> assembly of the materials</strong>.
            </p>
          </div>
        </div>

        {/* CONFIGURATION */}
        <div className="tech-block">
          <div className="tech-left">
            <img src={buildsystem2} alt="Building Configuration" className="single-img" />
          </div>

          <div className="tech-right">
            <h3>THE BUILDING’S CONFIGURATION</h3>
            <p>
              <strong>LOOM CRAFTS</strong> promotes modularity in construction.
              Buildings are no longer designed, but <strong>configured</strong>
              using standard components produced in the factory.
            </p>
            <p>
              The shape, function and every surface—internal and external—
              are <strong>customizable</strong>.
            </p>
          </div>
        </div>

        {/* PRODUCT DISTRIBUTION */}
        <div className="tech-block">
          <div className="tech-left">
            <img src={buildsystem3} alt="Product Distribution" className="single-img" />
          </div>

          <div className="tech-right">
            <h3>PRODUCT DISTRIBUTION</h3>
            <p>
              Prefab components are delivered directly to the site and
              <strong> installed rapidly</strong> using error-proof joint systems.
            </p>
            <p>
              This ensures environmentally friendly products, fast mounting,
              refined <strong>design</strong> and <strong>high quality buildings</strong>.
            </p>
          </div>
        </div>

      </section>

      <section className="contact-section">
        {/* BLACK TITLE BAR */}
        <div className="contact-header">
          <h2>contact us</h2>
        </div>

        {/* FORM */}
        <form className="contact-form">
          {/* ROW 1 */}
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

          {/* ROW 2 */}
          <div className="contact-row">
            <div className="contact-field phone-field">
              <label>Phone *</label>
              <div className="phone-input">
                <span className="flag">🇮🇳</span>
                <input type="text" placeholder="Enter your phone number" />
              </div>
            </div>

            <div className="contact-field">
              <label>Email *</label>
              <input type="email" placeholder="Enter your email" />
            </div>
          </div>

          {/* ROW 3 */}
          <div className="contact-field full-width">
            <label>City, State *</label>
            <input type="text" placeholder="Kindly enter your city & state" />
          </div>

          {/* MESSAGE */}
          <div className="contact-field full-width">
            <label>Write a message *</label>
            <textarea
              rows="5"
              placeholder="Kindly tell us more about your requirements"
            ></textarea>
          </div>

          {/* SUBMIT */}
          <button className="contact-submit">Submit</button>
        </form>
      </section>
      <section className="contact-info-cta ">
        {/* MAIN CTA */}
        <h2 className="cta-title">
          <a href="#contact">
            Like to discuss more ? Tell us your requirements →
          </a>
        </h2>

        <p className="cta-subtitle">
          We do projects all over the country, contact us today for more information
        </p>

        {/* CONTACT DETAILS */}
        <div className="cta-details">
          <p>
            Call / Whatsapp:{" "}
            <a href="tel:+918448440556">+91 84484 40556</a>
          </p>
          <p>
            Email:{" "}
            <a href="mailto:info@loomcrafts.com">info@loomcrafts.com</a>
          </p>

          <p className="cta-section-title">
            B2B / Architects / Designers / Projects:
          </p>
          <p>
            <a href="tel:+919871122239">+91 98711 22239</a>,{" "}
            <a href="tel:+919920386064">+91 99203 86064</a>
          </p>

          <p className="cta-section-title">
            Head office & Manufacturing unit:
          </p>
          <p>
            A-7/98 South Side GT Road Industrial Area, Ghaziabad-201009, UP, India
          </p>

          <p className="cta-section-title">Experience Centers in:</p>
          <p>Hyderabad | Nashik | Nagpur | Guwahati</p>
        </div>
        {/* SOCIAL ICONS */}
        <div className="cta-social">
          <img src={insta} alt="Social Icons" style={{ width: 50, height: 50 }} />
          <img src={facebook} alt="Social Icons" style={{ width: 50, height: 50 }} />
          <img src={linkedin} alt="Social Icons" style={{ width: 50, height: 50 }} />
          <img src={youtube} alt="Social Icons" style={{ width: 50, height: 50 }} />
        </div>
        {/* FOOT NOTE */}
        <p className="cta-foot">
          Projects done in{" "}
          <span>
            Bangalore, Chennai, Mumbai, Delhi NCR, Pune, Goa, Jaipur, Hyderabad
          </span>
        </p>

      </section>
      <div className="partner-header">
        <h2>partner with us</h2>
      </div>
      <section
        className="partner-hero"
        style={{ backgroundImage: `url(${sr1})` }}
      >
        <div className="partner-overlay">
          <h1>
            Become a City Franchise <br /> Partner
          </h1>

          <p>
            Zero Franchise Fee | High Returns | Exclusive City Rights
          </p>

          <button className="partner-btn">
            Apply Now →
          </button>
        </div>
      </section>
      <section className="partner-content">
        <div className="partner-content-inner">
          <h2>
            Partner with Loom Crafts – Redefining the Future of Living
          </h2>

          <p>
            At Loom Crafts, we are transforming the way India builds with our
            innovative modular prefab homes and cottages, trusted by leading
            hospitality brands and resort developers nationwide.
          </p>

          <p>
            As demand for sustainable, stylish, and rapidly deployable structures
            grows, we are expanding our footprint and inviting passionate
            entrepreneurs, businesses, and real estate professionals to become
            our franchise partners.
          </p>

          <p>
            With 19+ years of industry expertise, robust backend support, and a
            powerful brand name, Loom Crafts offers you a turnkey opportunity
            to build a profitable future in one of India’s fastest-growing
            sectors.
          </p>

          <p className="highlight">
            Join us today and be the face of modular innovation in your region.
          </p>
        </div>
      </section>

      <section className="resort-section">

        {/* TOP BLACK BAR */}
        <div className="resort-header">
          <h2>Resort Development Services</h2>
        </div>

        {/* MAIN CONTENT */}
        <div
          className="resort-body"
          style={{ backgroundImage: `url(${resortbg})` }}
        >
          <div className="resort-card">
            <h3>
              Resort Development Services, right from planning till final handover
            </h3>

            <p>
              Want to build your own resort? We’ll take care of everything—from
              design to handover. We transform your glamorous natural location
              into an attractive tourism destination and guide you on your way
              from start to finish.
            </p>
            <button className="moreinfo">More Information</button>
          </div>
        </div>
      </section>
      <section className="partner-re-section">

        {/* TOP BLACK BAR */}
        <div className="partner-re-header">
          <h2>Partner With Us – Real Estate Developers</h2>
        </div>

        {/* BACKGROUND IMAGE SECTION */}
        <div
          className="partner-re-body"
          style={{ backgroundImage: `url(${partnerwithus2})` }}
        >
          {/* WHITE CONTENT CARD */}
          <div className="partner-re-card">
            <h3>
              Collaboration Opportunity for Real Estate Developers & Builders
              Across India
            </h3>

            <p>
              We are inviting visionary real estate developers and builders who
              are into the development of farmhouses, holiday homes, and weekend
              retreats to collaborate with Loom Crafts, India’s leading name in
              prefab modular homes and cottages.
            </p>
            <button className="moreinfo">More Information</button>
          </div>
        </div>

      </section>
      <section className="also-check-section">

        {/* TOP BLACK BAR */}
        <div className="also-check-header">
          <h2>also check</h2>
        </div>

        {/* IMAGE BACKGROUND */}
        <div
          className="also-check-body"
          style={{ backgroundImage: `url(${alsocheck})` }}
        >
          {/* CONTENT CARD */}
          <div className="also-check-card">
            <h3>Loom Crafts Outdoor Furniture</h3>

            <p>
              Experience luxury and comfort with Loom Crafts' outdoor furniture,
              designed for all-weather durability and sophistication.
            </p>

            <p>
              As India’s largest manufacturer, we create beautiful, handcrafted
              pieces, perfect for hotels, resorts, and homes.
            </p>

            <p>
              Our collection includes loungers, daybeds, dining sets, and sofas,
              ensuring timeless elegance for any outdoor space.
            </p>
            <button className="moreinfo">More Information</button>
          </div>


        </div>

      </section>

      <section className="faq-section">

        {/* HEADER */}
        <div className="faq-header">
          <h2>Frequently asked questions (FAQ)</h2>
        </div>

        {/* CONTENT */}
        <div className="faq-container">

          <div className="faq-item">
            <h3>What is the cost of prefab modular homes in India?</h3>
            <p>
              The cost of a prefab modular home in India depends on the size, design,
              and finishes. At Loom Crafts, our single-room prefab cottages and
              glamping pods start from ₹7.25 lakh, while 1 BHK modular cottages
              range from ₹11.8 lakh to ₹28 lakh, 2 BHK prefab homes start at ₹23 lakh,
              and 3 & 4 BHK villas go up to ₹98 lakh.
            </p>
          </div>

          <div className="faq-item">
            <h3>How long does it take to build a prefab modular house?</h3>
            <p>
              Unlike traditional construction, our prefab modular cottages are
              factory-made and ready to install in just 45–90 days depending on size.
              Single-room pods are ready in 45 days, 1 & 2 BHK homes in 60 days,
              and larger villas in 75–90 days.
            </p>
          </div>

          <div className="faq-item">
            <h3>What is the lifespan and warranty of Loom Crafts prefab homes?</h3>
            <p>
              Every Loom Crafts prefab home comes with a 20-year warranty on structure
              and leakage. With proper care, the design life exceeds 50+ years and is
              suitable for all Indian climates.
            </p>
          </div>

          <div className="faq-item">
            <h3>Are prefab homes suitable for all locations and terrains?</h3>
            <p>
              Yes, our modular homes are designed for flat land, hills, coastal areas,
              and forest regions. We customize foundations using RCC plinths,
              elevated columns, or precast blocks.
            </p>
          </div>

          <div className="faq-item">
            <h3>Can prefab modular homes be customized?</h3>
            <p>
              Absolutely. You can choose layouts, roof styles, cladding materials,
              interiors, and finishes across A-Frame, BarnHouse, ModAlpine, PodVilla,
              and Concept Home designs.
            </p>
          </div>

          <div className="faq-item">
            <h3>Do prefab modular cottages meet Indian building codes?</h3>
            <p>
              Yes. All homes comply with Indian Standards (IS codes) and are
              engineered using STAAD-Pro to withstand earthquakes, heavy rain,
              and winds up to 180 km/hr.
            </p>
          </div>

          <div className="faq-item">
            <h3>Are prefab homes eco-friendly and energy-efficient?</h3>
            <p>
              Yes. Prefab construction uses recyclable materials, energy-efficient
              insulation, and zero-wastage factory processes for sustainability.
            </p>
          </div>

          <div className="faq-item">
            <h3>Where in India does Loom Crafts deliver prefab homes?</h3>
            <p>
              We deliver nationwide — including Delhi NCR, Goa, Mumbai, Pune,
              Bangalore, Hyderabad, Chennai, Kerala, Kolkata, Guwahati, and more.
            </p>
          </div>

          <div className="faq-item">
            <h3>Do you make wooden homes?</h3>
            <p>
              We provide the wooden cottage look using wood-finish cladding over
              termite-proof LGSF structures.
              <br />
              <a href="#">Learn more → Click here</a>
            </p>
          </div>

        </div>
      </section>
      <section className="testimonials-section">

        {/* TITLE BAR */}
        <div className="testimonials-header">
          <h2>Testimonials</h2>
        </div>

        {/* MAIN VIDEO + TEXT */}
        <div className="walkthrough-section1">

          {/* VIDEO THUMBNAIL */}
          <div
            className="walkthrough-video"
            role="button"
            aria-label="Play walkthrough video"
            tabIndex={0}
            ref={thumbnailRef}
            onClick={openVideo}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openVideo();
              }
            }}
          >
            {/* <video
              // src={lady
              muted
              playsInline
              preload="metadata"
              className="thumbnail-video"
            /> */}

            {/* 🔥 CENTER PLAY ICON */}
            <div className="play-overlay">
              ▶
            </div>
          </div>

          {/* TEXT */}
          <div className="walkthrough-text">
            <h2>
              Take a look at this beautiful 4BHK Double A-Frame cottage we built for
              Mrs. Kavita Taneja in Nagpur!
              <br /><br />
              <span>
                She shares her honest review & a walkthrough of her stunning modular home.
              </span>
            </h2>
          </div>
        </div>

        {/* VIDEO POPUP MODAL */}
        {showVideo && (
          <div className="video-modal" onClick={closeVideo}>
            <div className="video-modal-inner" onClick={(e) => e.stopPropagation()}>
              <button
                ref={closeBtnRef}
                className="modal-close"
                onClick={closeVideo}
              >
                ✕
              </button>

              {/* <video
                ref={videoRef}
                src={lady}
                controls
                autoPlay
              /> */}
            </div>
          </div>
        )}

        {/* HORIZONTAL SCROLL VIDEOS */}
        <div className="testimonials-grid scroll-x">
          <div className="testimonial-thumb"><span>▶</span></div>
          <div className="testimonial-thumb"><span>▶</span></div>
          <div className="testimonial-thumb"><span>▶</span></div>
          <div className="testimonial-thumb"><span>▶</span></div>
        </div>

      </section>

      <section className="blog-section">
        {/* HEADER */}
        <div className="blog-header">
          <h2>Blog Posts</h2>
        </div>

        {/* BLOG GRID */}
        <div className="blog-wrapper">
          <div className="blog-grid">
            {visibleBlogs.map((blog, index) => (
              <Link to={blog.link} key={index} className="blog-card">
                <img src={blog.image} alt={blog.title} />

                <div className="blog-info">
                  <h3>{blog.title}</h3>
                  <p>{blog.desc}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* PAGINATION */}
          <div className="blog-pagination">
            <button onClick={() => setPage(1)} disabled={page === 1}>
              &laquo;
            </button>

            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              &lsaquo;
            </button>

            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={page === i + 1 ? "active" : ""}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              &rsaquo;
            </button>

            <button
              onClick={() => setPage(totalPages)}
              disabled={page === totalPages}
            >
              &raquo;
            </button>
          </div>
        </div>
      </section>

      <section className="long-content-section">
        <div className="long-content-wrapper">

          <p>
            At Loom Crafts Prefab Modular Homes & Cottages, we bring together more than
            19 years of expertise to deliver India’s most trusted range of prefabricated
            houses, modular villas, factory-made cottages, readymade homes, quick-build
            farmhouses, eco-resort cottages, glamping pods, and tree houses. Our technology
            combines light gauge steel framing, rockwool insulation, cement fiber cladding,
            waterproofing membranes, and energy-efficient finishes to ensure that every
            prefab home is durable, eco-friendly, and ready to move in within 45 to 90 days,
            unlike traditional construction that takes years.
          </p>

          <p>
            We have successfully delivered 500+ prefab modular homes across India,
            covering Delhi NCR (Noida, Gurgaon, Faridabad), Mumbai, Pune, Bangalore,
            Hyderabad, Chennai, Coimbatore, Kochi, Ahmedabad, Surat, Vadodara, Jaipur,
            Lucknow, Dehradun, Guwahati, Raipur, Bhubaneswar, Kolkata, Nagpur, Nashik,
            Goa, Kerala, Shimla, Manali, Rishikesh, Coorg, Lonavala, and other cities,
            making us the preferred choice for resorts, hotels, real estate developers,
            landowners, and individual homeowners.
          </p>

          <p>
            Our product range is unmatched — from compact single-room glamping pods and
            Bali-style cottages starting at just ₹7.25 lakh, to studio homes like ModRoom XL
            and SmartHouse between ₹10–16 lakh, perfect for farm stays, eco-resorts, and
            weekend rentals. For small families or second homes, we offer 1 BHK prefab
            houses priced ₹18–28 lakh and 2 BHK modular cottages priced ₹23–47 lakh, with
            designs such as A-Frame, Vista, ModAlpine, AlpineVilla, BarnHouse, and PodVilla.
          </p>

          <p>
            Larger projects include 3 BHK modular villas starting ₹41 lakh up to ₹56 lakh
            and premium 4 BHK prefabricated houses ranging from ₹65 lakh to ₹90 lakh,
            designed for spacious living, boutique resorts, and luxury farmhouses.
            Our portfolio also includes tree houses, twin-room cottages, cabin-on-wheels,
            and custom-designed modular farmhouses.
          </p>

          <p>
            Whether you are searching for prefabricated houses in India, modular homes near
            me, prefab cottages for resorts in Goa, farmhouses in Delhi NCR, luxury A-frame
            villas in Lonavala, or eco-friendly prefab houses in Kerala or Coorg, Loom Crafts
            has a solution tailored for you. By choosing Loom Crafts, you not only save time
            and money but also invest in sustainable, recyclable, and future-ready homes.
          </p>

        </div>
      </section>


    </section>
  </>
  );
}
