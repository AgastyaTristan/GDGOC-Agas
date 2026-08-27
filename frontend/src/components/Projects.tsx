import { useState, useEffect } from 'react';
import type { Project } from '../interfaces';
import ProjectCard from './ProjectCard';
import { Link } from 'react-router-dom';
import useAnimation from '../hooks/useAnimation';
import { getProjects } from '../services/api';
import './Projects.css';

const Projects = ({ showAll = false }: { showAll?: boolean }) => {
  const [titleRef, titleVisible] = useAnimation();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getProjects()
      .then(setProjects)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const displayData = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <div
          ref={titleRef}
          className={`projects-header fade-in ${titleVisible ? 'visible' : ''}`}
        >
          <div>
            <h2 className="section-title">Projects</h2>
            <p className="section-subtitle">
              Browse through a selection of my recent work, showcasing various
              technologies and creative solutions.
            </p>
          </div>
          {!showAll && (
            <Link to="/projects" className="see-more-btn">
              See More <span className="arrow">&#8599;</span>
            </Link>
          )}
          {showAll && (
            <Link to="/" className="back-btn">
              <span className="arrow">&#8592;</span> Back to Home
            </Link>
          )}
        </div>
        <div className="projects-list">
          {loading && <p>Loading projects...</p>}
          {error && <p style={{ color: 'red' }}>Error: {error}</p>}
          {!loading && !error && displayData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
