/* src/app/projects/private-farm-house-projects/2bhk-lonavala.tsx */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Image Imports
import fullwidth from '../../../assets/projects/privatefarm/cabana.avif';
import bed1 from '../../../assets/projects/privatefarm/lonavala/bed.webp';
import wash from '../../../assets/projects/privatefarm/lonavala/wash.webp';
import outer from '../../../assets/projects/privatefarm/lonavala/outer.webp';
import couch1 from '../../../assets/projects/privatefarm/lonavala/couch.webp';
import dine from '../../../assets/projects/privatefarm/lonavala/dine.webp';
import bed2 from '../../../assets/projects/privatefarm/lonavala/bed2.webp';
import couch2 from '../../../assets/projects/privatefarm/lonavala/couch2.webp';
import building from '../../../assets/projects/privatefarm/lonavala/building.webp';

// Icons
import nextArrow from '../../../assets/next.png';
import backArrow from '../../../assets/back.png';

export default function Cabana() {
  const [lightbox, setLightbox] = useState({ isOpen: false, index: 0 });
  
  // Re-ordered array for seamless Lightbox navigation based on the visual layout
  const galleryImages = [dine, couch1, building, bed1, wash, outer, bed2, couch2];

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
              Cabana 3 BHK cottage<br />
              @ Nashil | Prefab<br/>
              Modular Homes &<br />
              Cottages by Pre<br/>
              Fab Home
            </h1>
            <div className="meta-box">
              <strong>Location</strong>
              <p>Lonavala</p>
            </div>
            <div className="meta-box">
              <strong>Project type</strong>
              <p>Private farm house / homestay / Airbnb / Stayvista</p>
            </div>
            <div className="meta-box">
              <strong>Link</strong>
              <a href="#" className="project-link">Check project website</a>
            </div>
          </div>
          <div className="info-right">
            <p className="description-text">
              Introducing the ModAlpine 2BHK Prefab Modular Cottage at Lonavala. 
              As leading Modular Home Builders, we specialise in creating factory-made 
              structures perfect for resorts, farmhouses, and more. 
              Experience the convenience and quality of our modular homes and 
              cottages, designed to elevate your living spaces with efficiency and 
              style.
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
              <img src={dine} alt="Dining Area" />
            </div>

            {/* COLUMN 2: Stacking items next to Dine */}
            <div className="gallery-item" onClick={() => openLightbox(1)}>
              <img src={couch1} alt="Couch Area" />
            </div>
            <div className="gallery-item" onClick={() => openLightbox(2)}>
              <img src={building} alt="Building Exterior" />
            </div>

            {/* CONTINUING GRID: Normal layout below */}
            <div className="gallery-item" onClick={() => openLightbox(3)}>
              <img src={bed1} alt="Bedroom 1" />
            </div>
            <div className="gallery-item" onClick={() => openLightbox(4)}>
              <img src={wash} alt="Washroom" />
            </div>
            <div className="gallery-item" onClick={() => openLightbox(5)}>
              <img src={outer} alt="Exterior View" />
            </div>
            <div className="gallery-item" onClick={() => openLightbox(6)}>
              <img src={bed2} alt="Bedroom 2" />
            </div>
          </div>
        </section>

        {/* 4. Next Project Footer */}
        <footer className="next-project-footer">
          <Link to="/projects/saltboxnagpur" className="next-link">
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
        .hero-image-container { width: 100%; height: 550px; overflow: hidden; }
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
        .next-project-footer { padding: 60px 0; border-top: 1px solid #eee; display: flex; justify-content: flex-end; }
        .next-link { display: flex; align-items: center; gap: 15px; text-decoration: none; color: #524F4F; font-size: 1.3rem; font-weight: 500; }
        .next-link img { width: 35px; }

        /* Lightbox Overlay */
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