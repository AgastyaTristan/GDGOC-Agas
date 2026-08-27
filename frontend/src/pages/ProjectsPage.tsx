import Projects from '../components/Projects';
import './Page.css';

const ProjectsPage = () => {
  return (
    <div className="page">
      <Projects showAll={true} />
    </div>
  );
};

export default ProjectsPage;
