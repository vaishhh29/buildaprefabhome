/* src/app/projects/private-farm-house-projects/2bhk-lonavala.tsx */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Image Imports
import fullwidth from '../../../assets/projects/privatefarm/holidayhomes.avif';
import bed1 from '../../../assets/projects/privatefarm/saltbox/bed.avif';
import bed2 from '../../../assets/projects/privatefarm/saltbox/bed2.avif';
import couch from '../../../assets/projects/privatefarm/saltbox/couch.avif';
import outer from '../../../assets/projects/privatefarm/saltbox/outer.avif';
import wash from '../../../assets/projects/privatefarm/saltbox/wash.avif';

// Icons
import nextArrow from '../../../assets/next.png';
import backArrow from '../../../assets/back.png';

export default function HolidayHomesTanmargs() {
  const [lightbox, setLightbox] = useState({ isOpen: false, index: 0 });
  
  // Re-ordered array for seamless Lightbox navigation based on the visual layout
  const galleryImages = [bed2, couch,  bed1, wash,outer ];

  const openLightbox = (index: number) => setLightbox({ isOpen: true, index });
  const closeLightbox = () => setLightbox({ isOpen: false, index: 0 });

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightbox((prev) => ({ ...prev, index: (prev.index + 1) % galleryImages.length }));
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightbox((prev) => ({ ...prev, index: (prev.index - 1 + galleryImages.length) % galleryImages.length }));
  };

  return (
    <main className="project-detail-wrapper">
      <div className="content-container">
        
        {/* 1. Info Section */}
        <section className="info-section">
          <div className="info-left">
            <h1 className="project-title">
              Holiday Homes @<br />
              Tanmarg | Prefab<br />
              Modular Homes & <br /> Cottages by Pre Fab<br /> Home, India

            </h1>
            <div className="meta-box">
              <strong>Location</strong>
              <p>Tanmarg, Kashmir</p>
            </div>
            <div className="meta-box">
              <strong>Project type</strong>
              <p>Holiday Homes</p>
            </div>
          </div>
          <div className="info-right">
            <p className="description-text">
Introducing a project by Pre Fab Home, a renowned Modular Home Builder. Our project, "Holiday Homes @ Tanmarg | Prefab Modular Home & Cottage by Pre Fab Home India" showcases our expertise in manufacturing and supplying Prefab Modular Homes & Cottages, Pods, and Factory-made structures ideal for Resorts and Farmhouses. Experience the innovative designs and quality craftsmanship that Pre Fab Home is known for, bringing luxury and comfort to your holiday living spaces.           </p>
            <p className="description-text">
             This is also our Experience Center in Nashik, Maharashtra
            </p>
          </div>
        </section>

        {/* 2. Hero Image (Reduced Height) */}
        <section className="image-block">
          <div className="hero-image-container">
            <img src={fullwidth} alt="Lonavala Main" className="responsive-img hero-fit" />
          </div>
        </section>

        {/* 3. Custom Asymmetric Grid */}
        <section className="image-block">
          <div className="custom-gallery-grid">
            
            {/* COLUMN 1: Dine (Large, spans 2 rows) */}
            <div className="gallery-item large-row" onClick={() => openLightbox(0)}>
              <img src={bed2} alt="Dining Area" />
            </div>

            {/* COLUMN 2: Stacking items next to Dine */}
            <div className="gallery-item" onClick={() => openLightbox(1)}>
              <img src={couch} alt="Couch Area" />
            </div>

            {/* CONTINUING GRID: Normal layout below */}
            <div className="gallery-item" onClick={() => openLightbox(3)}>
              <img src={bed1} alt="Bedroom 1" />
            </div>
            <div className="gallery-item" onClick={() => openLightbox(4)}>
              <img src={wash} alt="Washroom" />
            </div>
            <div className="gallery-item" onClick={() => openLightbox(4)}>
              <img src={couch} alt="couch" />
            </div>
          </div>
        </section>

        {/* 4. Next Project Footer */}
         <footer className="next-project-footer">
                  {/* Previous moved to the left */}
                  <Link to="/projects/cabana-3-bhk-cottage-nashil" className="next-link prev-link">
                    <img src={backArrow} alt="Previous" />
                    <span>Previous Project</span>
                  </Link>
        
                  {/* Next stays on the right */}
                  <Link to="/projects/farm-house-hyderabad" className="next-link">
                    <span>Next Project</span>
                    <img src={nextArrow} alt="Next" />
                  </Link>
                </footer>
      </div>

      {/* Lightbox Component */}
      {lightbox.isOpen && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <button className="close-btn" aria-label="Close">&times;</button>
          <button className="nav-btn prev" onClick={prevImage}><img src={backArrow} alt="Back" /></button>
          <div className="lightbox-content">
            <img src={galleryImages[lightbox.index]} alt="Full view" />
          </div>
          <button className="nav-btn next" onClick={nextImage}><img src={nextArrow} alt="Next" /></button>
        </div>
      )}

      <style>{`
        .project-detail-wrapper { padding-top: 140px; background: #fff; }
        .content-container { max-width: 2500px; margin: 0 auto; padding: 0 5%; }

        /* Typography & Layout */
        .info-section { display: flex; gap: 180px; margin-bottom: 80px; }
        .project-title { font-family: serif; font-size: 3.5rem; line-height: 1.1; color: #524F4F; margin-bottom: 30px; font-weight: 400; }
        .meta-box { margin-bottom: 20px; }
        .meta-box strong { display: block; font-size: 1.1rem; color: #333; }
        .meta-box p, .project-link { color: #666; text-decoration: none; }
        .description-text { line-height: 1.6; color: #333; font-size: 1.15rem; padding-top: 10px; max-width: 550px; text-align: justify; }

        .image-block { margin-bottom: 70px; }
        
        /* Hero Styling */
        .hero-image-container { width: 100%; height: 900px; overflow: hidden; }
        .hero-fit { width: 100%; height: 100%; object-fit: cover; object-position: center; }

        /* Asymmetric Grid Logic */
        .custom-gallery-grid { 
          display: grid; 
          grid-template-columns: repeat(2, 1fr); 
          grid-auto-rows: 450px; 
          gap: 30px; 
        }
        .gallery-item { cursor: pointer; background: #f9f9f9; overflow: hidden; position: relative; }
        .large-row { grid-row: span 2; } /* Spans two rows vertically on the left column */
        .gallery-item img { width: 100%; height: 100%; object-fit: cover; transition: 0.5s ease; }
        .gallery-item:hover img { opacity: 0.8; transform: scale(1.02); }

        /* Navigation & Footer */
        .next-project-footer { 
          padding: 60px 0; 
          border-top: 1px solid #eee; 
          display: flex; 
          justify-content: space-between; /* This pushes links to opposite sides */
          align-items: center;
        }
        .next-link { 
          display: flex; 
          align-items: center; 
          gap: 15px; 
          text-decoration: none; 
          color: #524F4F; 
          font-size: 1.3rem; 
          font-weight: 500; 
          transition: transform 0.3s;
        }
        .next-link:hover { transform: translateX(5px); }
        .prev-link:hover { transform: translateX(-5px); }
        .next-link img { width: 35px; }

        .lightbox-overlay { position: fixed; inset: 0; background: rgba(255,255,255,0.98); z-index: 10000; display: flex; align-items: center; justify-content: center; }
        .lightbox-content img { max-width: 85vw; max-height: 85vh; object-fit: contain; }
        .nav-btn { position: absolute; background: none; border: none; cursor: pointer; padding: 20px; z-index: 10001; }
        .nav-btn img { width: 40px; }
        .prev { left: 5%; }
        .next { right: 5%; }
        .close-btn { position: absolute; top: 30px; right: 5%; font-size: 3rem; border: none; background: none; cursor: pointer; z-index: 10001; }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
          .info-section { flex-direction: column; gap: 30px; }
          .custom-gallery-grid { grid-template-columns: 1fr; grid-auto-rows: auto; }
          .large-row { grid-row: auto; aspect-ratio: 1/1; }
          .gallery-item { aspect-ratio: 3/2; }
          .hero-image-container { height: 350px; }
          .project-title { font-size: 2.5rem; }
        }
      `}</style>
    </main>
  );
}