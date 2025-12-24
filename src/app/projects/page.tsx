import React from 'react';
import { Link } from 'react-router-dom';

// Vite handles these imports as URL strings
import privateFarm from '../../assets/projects/privatefarm/privatefarm.avif';
import resort from '../../assets/projects/resort/resort.avif';
import commercial from '../../assets/projects/commercial/commercial.avif';
import siteoffice from '../../assets/projects/siteoffice/siteoffice.avif';
import experiencecenter from '../../assets/projects/experiencecenter/experiencecenter.avif';
import callIcon from "../../assets/partnerwithus/call.png";
import architectIcon from "../../assets/partnerwithus/architect.png";
import officeIcon from "../../assets/partnerwithus/office-building.png";

export default function ProjectsPage() {
  const projects = [
    { id: 1, src: privateFarm, title: 'Private Farm House Projects', path: 'all-projects' },
    { id: 2, src: resort, title: 'Resort Projects', path: 'resort-projects' },
    { id: 3, src: commercial, title: 'Commercial Boutique Home Stays', path: 'commercial' },
    { id: 4, src: siteoffice, title: 'Site Office ', path: 'siteoffice' },
    { id: 5, src: experiencecenter, title: 'Pre Fab Home Experience Centers', path: 'experiencecenter' },
  ];

  return (
    <main className="projects-page-wrapper">
      <div className="projects-container">
        {/* Project Grid */}
       <div className="project-grid">
  {projects.map((project) => (
    <Link 
      key={project.id} 
      to={project.path} 
      style={{ textDecoration: 'none' }}
    >
      <div className="image-wrapper">
        <img 
          src={project.src} 
          alt={project.title} 
          className="project-img" 
        />
        <div className="title-overlay">
          <span className="project-title-text">{project.title}</span>
        </div>
      </div>
    </Link>
  ))}
</div>

        {/* Top Description Text Section */}
        <section className="description-section">
          <p>
            Over the years, Prefab Modular Homes & Cottages has successfully executed some of the most iconic prefabricated home and resort projects across India, making us the trusted partner for landowners, hoteliers, developers, and families looking for quick, eco-friendly, and customizable building solutions. With more than 500 prefab homes delivered and over 3,5,000 sq. ft. manufactured, our projects range from compact single-room glamping pods in Coorg and Kerala, to luxury 4 BHK modular villas in Delhi NCR, Gurgaon, and Nagpur, to eco-resort clusters in Goa, Rishikesh, Kasauli, and Manali. Each project is designed with precision in our factory and installed on-site in just 45–90 days, ensuring zero delays, minimal wastage, and superior quality.
          </p>
          <p>
            Some of our landmark projects include double A-frame 4 BHK farmhouses in Manesar and Nagpur, multiple cottages for boutique resorts in New Delhi and Kasauli, 2 BHK ModAlpine villas in Lonavala, Cabana-style cottages in Sadhu Pul (Himachal Pradesh), resort villas in Rishikesh and Dehradun, glamping pods and cabins-on-wheels in Bangalore, eco-friendly cottages in Coorg for homestays, and tree houses for boutique retreats in Kerala and the Western Ghats. Each project reflects our commitment to modern architecture, durability, sustainability, and comfort, making prefab homes not only a faster alternative to traditional construction but also a smarter investment.
          </p>
          <p>
            Whether you are looking to build a farmhouse in Delhi NCR, Noida, or Jaipur, a holiday home in Goa or Kerala, a boutique resort in Shimla, Manali, or Rishikesh, or a rental villa in Pune, Hyderabad, or Chennai, our completed projects stand as a testament to the versatility of our modular prefab construction technology. With a wide portfolio that spans individual farmhouses, family homes, resort clusters, and commercial hospitality ventures, Pre Fab Home continues to set benchmarks in the prefab industry in India. Explore our projects below to see how we have transformed ideas into reality with affordable prefab homes, luxury modular villas, and customized readymade cottages across the country.
          </p>
        </section>

        {/* Map and Stats Section */}
        <section className="map-stats-section">
          <div className="map-column">
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14000.0!2d77.44!3d28.67!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf1bb41c50fdf%3A0xe6f06fd26a779831!2sGhaziabad%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000" 
                width="100%" 
                height="450" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                title="Pre Fab Home Projects Map"
              ></iframe>
          </div>
          <div className="stats-text-column">
            <h2>600+ Cottages & Homes Across India</h2>
            <p>
              Over the past five years, Pre Fab Home has proudly delivered more than 600 prefab cottages and homes across India, each one a symbol of sustainable innovation and modern living. This map is more than just a collection of pins – it’s a reflection of dreams brought to life in every corner of the country. 
              From the snowy landscapes of Himachal and Uttarakhand to the vibrant deserts of Rajasthan, from serene coastal retreats in Goa and Kerala to lush green escapes in the Northeast, our projects span diverse geographies and lifestyles. Each cottage is designed to blend seamlessly with its environment, offering unmatched durability, comfort, and style while reducing the time, cost, and waste associated with traditional construction. 
              Whether it’s a luxury resort, a second home in the hills, or a boutique homestay, our modular technology has enabled hundreds of clients to realize their vision quickly and efficiently. As we continue to grow, this map will only get denser, marking not just our presence but also the trust and confidence of people who believe in building smarter, greener, and better with Pre Fab Home.
            </p>
          </div>
        </section>

        {/* Contact Us Section with 3 Columns */}
        <div className="contact-heading">
            <h1>CONTACT US</h1>
            <p>We do projects all over the country, contact us today for more information</p>
        </div>

        <section className="contact-grid">
          <div className="contact-col">
            <div className="contact-icon">  <img 
                      src={callIcon} 
                      alt="Call Icon"
                      style={{
                        width: '50px',
                        height: '35px',
                        objectFit: 'contain'
                      }}
                    /></div>
            <h3>General Enquiries</h3>
            <p>Call / Whatsapp: <a href="tel:+918448440556">+91 8448440556</a></p>
            <p>Email: <a href="mailto:info@loomcrafts.com">info@loomcrafts.com</a></p>
          </div>

          <div className="contact-col">
            <div className="contact-icon"> 
                <img 
                      src={architectIcon} 
                      alt="Architect Icon"
                      style={{
                        width: '50px',
                        height: '50px',
                        objectFit: 'contain'
                      }}
                    /></div>
            <h3>B2B / Architects / Designers</h3>
            <div className="person-contact">
                <strong>Mr Rahul Jindal</strong>
                <p><a href="tel:+919871122239">+91 9871122239</a> | <a href="mailto:rahul@loomcrafts.com">rahul@loomcrafts.com</a></p>
            </div>
            <div className="person-contact">
                <strong>Ms Parul Jindal</strong>
                <p><a href="tel:+919920386064">+91 9920386064</a> | <a href="mailto:parul@loomcrafts.com">parul@loomcrafts.com</a></p>
            </div>
          </div>

          <div className="contact-col">
            <div className="contact-icon">
                <img 
                        src={officeIcon} 
                        alt="Office Icon"
                        style={{
                          width: '50px',
                          height: '50px',
                          objectFit: 'contain'
                        }}
                      />
            </div>
            <h3>Head Office & Manufacturing Unit</h3>
            <p>A-7/98 South Side GT Road</p>
            <p>Industrial Area, Ghaziabad-201009</p>
            <p>Uttar Pradesh, India</p>
          </div>
        </section>
      </div>

      <style>{`
        .projects-page-wrapper {
          width: 100%;
          background-color: #fff;
          font-family: 'Inter', sans-serif;
        }

        .projects-container {
          padding: 150px 40px; 
          max-width: 1600px;
          margin: 0 auto;
        }

        .project-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr); 
          gap: 40px; 
          margin-bottom: 80px;
        }

        .image-wrapper {
          position: relative;
          height: 80vh; 
          min-height: 600px;
          overflow: hidden;
          cursor: pointer;
          background-color: #f0f0f0;
        }

        .project-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.8s ease;
        }

        .title-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.25);
          display: flex;
          justify-content: center;
          align-items: center;
          opacity: 1;
          transition: opacity 0.4s ease, background 0.4s ease;
        }

        .project-title-text {
          color: white;
          font-size: 1.5rem;
          text-align: center;
          padding: 0 40px;
          text-shadow: 0px 4px 10px rgba(0,0,0,0.5);
          letter-spacing: 1px;
        }

        .image-wrapper:hover .title-overlay {
          opacity: 0;
        }

        .image-wrapper:hover .project-img {
          transform: scale(1.05);
        }

        .description-section {
          max-width: 900px;
          margin: 0 auto 80px auto;
          line-height: 1.6;
          color: #524F45;
          font-size: 0.95rem;
          text-align: justify;
          font-family: serif;
        }

        .description-section p {
          margin-bottom: 1.5rem;
        }

        .map-stats-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          max-width: 900px; 
          margin: 0 auto 100px auto;
          align-items: start;
        }

        .stats-text-column h2 {
          font-family: serif;
          font-size: 1.6rem;
          color: #333;
          margin-bottom: 1.5rem;
          line-height: 1.2;
        }

        .stats-text-column p {
          font-family: serif;
          font-size: 0.9rem;
          color: #524F45;
          line-height: 1.5;
          text-align: justify;
        }

        .map-column iframe {
          border-radius: 4px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .contact-heading {
            text-align: center;
            margin-bottom: 60px;
        }

        .contact-heading h1 {
            font-size: 2.5rem;
            letter-spacing: 5px;
            color: #666;
            margin-bottom: 10px;
        }

        .contact-heading p {
            color: #888;
            font-size: 1rem;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
        }

        .contact-col h3 {
          color: #003399;
          font-size: 1.2rem;
          margin: 15px 0;
        }

        .contact-col p, .contact-col a {
          color: #666;
          text-decoration: none;
          font-size: 0.95rem;
          margin-bottom: 5px;
        }

        .contact-icon {
            font-size: 2.5rem;
        }

        .person-contact {
            margin-bottom: 15px;
        }

        @media (max-width: 1024px) {
          .image-wrapper { height: 60vh; }
          .contact-grid { grid-template-columns: 1fr; }
          .map-stats-section { grid-template-columns: 1fr; }
        }

        @media (max-width: 768px) {
          .project-grid { grid-template-columns: 1fr; }
          .projects-container { padding: 40px 20px; }
          .image-wrapper { height: 50vh; min-height: 400px; }
        }
      `}</style>
    </main>
  );
}