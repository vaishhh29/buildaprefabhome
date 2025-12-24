import React from 'react';
import { Link } from 'react-router-dom';

// 1. IMPORT ALL IMAGES INDIVIDUALLY
import resort from '../../../assets/projects/resort/resort.avif';
import mayfair from '../../../assets/projects/resort/mayfair.avif';
import sirmour from '../../../assets/projects/resort/sirmour.avif';
import glamping from '../../../assets/projects/resort/glamping.avif';
import sonar from '../../../assets/projects/resort/sonar.avif';
import sadhupul from '../../../assets/projects/resort/sadhupul.avif';
import goa from '../../../assets/projects/resort/goa.avif';
import chail from '../../../assets/projects/resort/chail.avif';
import lansdowne from '../../../assets/projects/resort/lansdowne.avif';
import goaresort from '../../../assets/projects/resort/goaresort.avif';
import chennai from '../../../assets/projects/resort/chennai.avif';
import crescent from '../../../assets/projects/resort/crescent.avif';

export default function ResortProjects() {
  const farmProjects = [
    // 2. ASSIGN THE IMPORTED VARIABLES TO THE SRC PROPERTY
    { id: 1, title: 'JUSTA RASA RETREAT & SPA, RISHIKESH', slug: 'justa-rasa', src: resort },
    { id: 2, title: 'Mayfair on Sea, Morjim, Goa', slug: 'mayfair-on-sea-morjim-goa', src: mayfair },
    { id: 3, title: 'Sirmour Baag @ Kasauli, Himachal | Prefab Modular Homes and Cottages in India by Pre Fab Home', slug: 'sirmour', src: sirmour },
    { id: 4, title: 'Glamping Resort @ Bangalore | Prefab Modular Homes and Cottages in India by Pre Fab Home', slug: 'glamping', src: glamping },
    { id: 5, title: 'Hotel Sonar Bangla, Taki, WB', slug: 'hotel-sonar-bangla-taki-wb', src: sonar },
    { id: 6, title: 'Resort @ Sadhupul, Himachal | Prefab Modular Homes & Cottages by Pre Fab Home, India', slug: 'sadhupul', src: sadhupul },
    { id: 7, title: 'Resort @ Goa | Prefab Modular Home & Cottage by Pre Fab Home India', slug: 'goa', src: goa },
    { id: 8, title: 'Resort @ Chail, Himachal  | Prefab Modular Home & Cottage by Pre Fab Home India', slug: 'chail', src: chail },
    { id: 9, title: 'Resort @ Lansdowne | Prefab Modular Home & Cottage by Pre Fab Home India', slug: 'lansdowne', src: lansdowne },
    { id: 10, title: 'Resort @ Goa | Prefab Modular Home & Cottage by Pre Fab Home India', slug: 'goaresort', src: goaresort },
    { id: 11, title: 'Resort @ Chennai | Prefab Modular Home & Cottage by Pre Fab Home India', slug: 'resort-chennai', src: chennai },
    { id: 12, title: 'Crescent Spa & Resort, Indore', slug: 'crescent', src: crescent },
  ];


  return (
    <main className="all-projects-wrapper">
      <div className="content-container">
        {/* Header Section */}
        <header className="projects-header">
          <h1>Resort Projects</h1>
          <p>
            Welcome to our portfolio of resort projects we have done around the country. Here you’ll find a selection of our work. Explore our resort projects to learn more about what we do.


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