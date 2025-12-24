import React from 'react';
import { Link } from 'react-router-dom';

// 1. IMPORT ALL IMAGES INDIVIDUALLY
import lonavalaImg from '../../../assets/projects/privatefarm/lonavala.avif';
import aframeManesarImg from '../../../assets/projects/privatefarm/double-a.avif';
import aframeNagpurImg from '../../../assets/projects/privatefarm/aframe.avif';
import doubleAframeNagpurImg from '../../../assets/projects/privatefarm/double-nagpur.avif';
import saltboxImg from '../../../assets/projects/privatefarm/saltbox.avif';
import cabanaImg from '../../../assets/projects/privatefarm/cabana.avif';
import holidayImg from '../../../assets/projects/privatefarm/holidayhomes.avif';
import farmhouseHydImg from '../../../assets/projects/privatefarm/farmhousehyd.avif';
import farmhouseNoidaImg from '../../../assets/projects/privatefarm/farmhousenoida.avif';

export default function AllProjects() {
  const farmProjects = [
    // 2. ASSIGN THE IMPORTED VARIABLES TO THE SRC PROPERTY
    { id: 1, title: '2BHK Prefab Modular Cottage at Lonavala', slug: '2bhk-lonavala', src: lonavalaImg },
    { id: 2, title: 'Double A Frame 4BHK Cottage @ Manesar, Haryana', slug: 'double-aframe-manesar', src: aframeManesarImg },
    { id: 3, title: 'A Frame 2bhk cottage @ Nagpur | Prefab Modular Homes & Cottages by Pre Fab Home, India', slug: 'a-frame-2bhk-cottage-nagpur', src: aframeNagpurImg },
    { id: 4, title: 'Double A Frame Cottage @ Nagpur', slug: 'double-a-frame-cottage-nagpur', src: doubleAframeNagpurImg },
    { id: 5, title: 'SaltBox 1BHK cottage @ Nagpur | Prefab Modular Homes & Cottages by Pre Fab Home, India', slug: 'saltbox-1bhk-cottage-nagpur', src: saltboxImg },
    { id: 6, title: 'Cabana 3 BHK cottage @ Nashil | Prefab Modular Homes & Cottages by Pre Fab Home, India', slug: 'cabana-3-bhk-cottage-nashil', src: cabanaImg },
    { id: 7, title: 'Holiday Homes @ Tanmarg | Prefab Modular Home & Cottage by Pre Fab Home India', slug: 'holiday-homes-tanmarg', src: holidayImg },
    { id: 8, title: 'Farm House @ Hyderabad | Prefab Modular Home & Cottage by Pre Fab Home India', slug: 'farm-house-hyderabad', src: farmhouseHydImg },
    { id: 9, title: 'Farm House @ Noida | Prefab Modular Home & Cottage by Pre Fab Home India', slug: 'farm-house-noida', src: farmhouseNoidaImg },
  ];

  return (
    <main className="all-projects-wrapper">
      <div className="content-container">
        {/* Header Section */}
        <header className="projects-header">
          <h1>Private Farm House Projects</h1>
          <p>
            Welcome to our portfolio of farm house projects we have done around the country. 
            Here you’ll find a selection of our work. Explore our farm house projects 
            to learn more about what we do.
          </p>
        </header>

        {/* 3x3 Grid Section */}
        <div className="projects-grid-3x3">
          {farmProjects.map((project) => (
            <Link 
              to={`/projects/${project.slug}`} 
              key={project.id} 
              className="grid-item-link"
            >
              <div className="project-card">
                <img src={project.src} alt={project.title} className="card-img" />
                <div className="card-overlay">
                  <span className="card-title">{project.title}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        .all-projects-wrapper {
          padding: 120px 40px 60px;
          background-color: #fff;
          font-family: 'Inter', sans-serif;
        }

        .content-container {
          max-width: 1400px;
          margin: 0 auto;
        }

        .projects-header {
          text-align: center;
          margin-bottom: 60px;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
        }

        .projects-header h1 {
          font-size: 2.9rem;
          color: #524F4F;
          margin-bottom: 20px;
          font-family: serif;
        }

        .projects-header p {
          font-size: 1.1rem;
          color: #666;
          line-height: 1.6;
        }

        .projects-grid-3x3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }

        .grid-item-link {
          text-decoration: none;
        }

        .project-card {
          position: relative;
          aspect-ratio: 4 / 5;
          overflow: hidden;
          background-color: #f5f5f5;
        }

        .card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }

        .card-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          display: flex;
          justify-content: center;
          align-items: center;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .card-title {
          color: #fff;
          font-size: 1.8rem;
          font-weight: 500;
          text-align: center;
          padding: 0 20px;
          letter-spacing: 1px;
          font-family:serif
        }

        .project-card:hover .card-overlay {
          opacity: 1;
        }

        .project-card:hover .card-img {
          transform: scale(1.1);
        }

        @media (max-width: 1024px) {
          .projects-grid-3x3 { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 600px) {
          .projects-grid-3x3 { grid-template-columns: 1fr; }
          .projects-header h1 { font-size: 2rem; }
        }
      `}</style>
    </main>
  );
}