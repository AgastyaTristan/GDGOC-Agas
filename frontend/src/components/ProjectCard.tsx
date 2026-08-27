import type { Project } from '../interfaces';
import useAnimation from '../hooks/useAnimation';
import './ProjectCard.css';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index = 0 }) => {
  const [ref, isVisible] = useAnimation();

  return (
    <div
      ref={ref}
      className={`project-card fade-in ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="project-card-left">
        <span className="project-year">{project.year}</span>
      </div>
      <div className="project-card-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-tech">
          {project.techStack.map((tech, index) => (
            <span key={index} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>
      <div className="project-card-right">
        {project.liveUrl && (
          <a href={project.liveUrl} className="discover-btn">
            Discover
          </a>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} className="discover-btn secondary">
            Code
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
