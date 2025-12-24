import React from 'react';
import { Link } from 'react-router-dom';

// 1. IMPORT ALL IMAGES INDIVIDUALLY
import cabana from '../../../assets/projects/privatefarm/cabana.avif';
import saltbox from '../../../assets/projects/commercial/saltbox.avif';
import nagpur from '../../../assets/projects/commercial/nagpur.avif';
export default function ExperienceProjects() {
  const farmProjects = [
    // 2. ASSIGN THE IMPORTED VARIABLES TO THE SRC PROPERTY
    { id: 1, title: 'Cabana 3 BHK cottage @ Nashil | Prefab Modular Homes & Cottages by Pre Fab Home India', slug: 'cabana', src: cabana },
    { id: 2, title: 'SaltBox 1BHK cottage @ Nagpur | Prefab Modular Home & Cottage by Pre Fab Home India', slug: 'saltboxnagpur', src: saltbox },
    { id: 3, title: 'A Frame 2bhk cottage @ Nagpur | Prefab Modular Home & Cottage by Pre Fab Home India', slug: 'aframe', src: nagpur },
];

  return (
    <main className="all-projects-wrapper">
      <div className="content-container">
        {/* Header Section */}
        <header className="projects-header">
          <h1>Pre Fab Home Experience Centers</h1>
         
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