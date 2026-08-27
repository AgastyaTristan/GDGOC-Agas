'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Project } from '../interfaces';
import { getProjects } from '../services/api';
import './projects-carousel.css';

function ProjectCard({
  project,
  isActive,
}: {
  project: Project;
  isActive: boolean;
}) {
  return (
    <article className={`carousel-card ${isActive ? 'active' : ''}`}>
      <div className="carousel-card-top">
        <span className="carousel-year">{project.year}</span>
        <span className="carousel-badge">Discover</span>
      </div>
      <h3 className="carousel-card-title">{project.title}</h3>
      <p className="carousel-card-text">{project.description}</p>
      <div className="carousel-tags">
        {project.techStack.map((tech) => (
          <span key={tech} className="carousel-tag">
            {tech}
          </span>
        ))}
      </div>
      <div className="carousel-card-footer">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            className="discover-btn"
            target="_blank"
            rel="noreferrer"
          >
            Discover
          </a>
        )}
      </div>
    </article>
  );
}

const ProjectsCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(2);
  const [projectsData, setProjectsData] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjects()
      .then(setProjectsData)
      .catch(() => setProjectsData([]))
      .finally(() => setLoading(false));
  }, []);

  const totalProjects = projectsData.length;

  useEffect(() => {
    if (totalProjects === 0) return;
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % totalProjects);
    }, 5500);

    return () => window.clearInterval(interval);
  }, [totalProjects]);

  const getProject = (index: number): Project =>
    projectsData[(index + totalProjects) % totalProjects]!;

  const activeProjects: Project[] = totalProjects > 0
    ? [getProject(activeIndex - 1), getProject(activeIndex), getProject(activeIndex + 1)]
    : [];

  if (loading) {
    return (
      <section id="projects" className="projects-carousel">
        <div className="projects-carousel-inner">
          <p style={{ textAlign: 'center' }}>Loading projects...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="projects-carousel">
      <div className="projects-carousel-inner">
        <div className="projects-carousel-header">
          <div>
            <span className="small-label">FEATURED WORK</span>
            <h2 className="main-title">Projects</h2>
            <p className="subtitle">
              Browse through a selection of my recent work, showcasing various
              technologies and creative solutions.
            </p>
          </div>
          <div className="carousel-controls">
            <span className="project-counter">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(totalProjects).padStart(2, '0')}
            </span>
            <div className="button-group">
              <button
                type="button"
                className="icon-button"
                onClick={() =>
                  setActiveIndex(
                    (current) => (current - 1 + totalProjects) % totalProjects,
                  )
                }
                aria-label="Previous project"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="icon-button"
                onClick={() =>
                  setActiveIndex((current) => (current + 1) % totalProjects)
                }
                aria-label="Next project"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="carousel-grid">
          {activeProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              isActive={index === 1}
            />
          ))}
        </div>

        <div className="carousel-footer">
          <div className="carousel-dots">
            {projectsData.map((project, index) => (
              <button
                key={project.id}
                type="button"
                className={`dot ${index === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Select project ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsCarousel;
