import type { Experience as ExperienceType } from '../interfaces';
import { Link } from 'react-router-dom';
import useAnimation from '../hooks/useAnimation';
import './Experience.css';

const allExperienceData: ExperienceType[] = [
  {
    id: 1,
    period: 'Jun 2026 - Present',
    role: 'Staff of Internal Division',
    company: 'Kelompok Studi Ekonomi dan Pasar Modal (KSEP) ITB',
    location: 'Bandung',
    description: 'Managing internal affairs and coordination within the organization.',
  },
  {
    id: 2,
    period: 'May 2026 - Present',
    role: 'Website Developer Explorer',
    company: 'Google Developer Groups on Campus ITB',
    location: 'Bandung',
    description: 'Exploring and developing web solutions as part of the GDGOC community.',
  },
  {
    id: 3,
    period: 'Jan 2026 - Jul 2026',
    role: 'Head of Publication, Documentation, and Design',
    company: 'IMPACT 6.0',
    location: 'Bandung',
    description: 'Leading publication, documentation, and design efforts for the event.',
  },
  {
    id: 4,
    period: 'Jan 2026 - Jul 2026',
    role: 'Documentation Staff',
    company: 'OGG FITB ITB 2026',
    location: 'Bandung',
    description: 'Handling documentation tasks for the orientation program.',
  },
  {
    id: 5,
    period: 'Nov 2025 - May 2026',
    role: 'Website/IT Staff',
    company: 'TEDxITB',
    location: 'Bandung',
    description: 'Managing website and IT infrastructure for TEDx events.',
  },
  {
    id: 6,
    period: 'Feb 2026 - Apr 2026',
    role: 'Website/IT Staff',
    company: 'Parade Wisuda April ITB 2026',
    location: 'Bandung',
    description: 'Developing and maintaining website for graduation ceremony.',
  },
  {
    id: 7,
    period: 'Oct 2025 - Feb 2026',
    role: 'Documentation Staff',
    company: 'Aku Masuk ITB 2026',
    location: 'Bandung',
    description: 'Documenting events and activities for student admission program.',
  },
  {
    id: 8,
    period: 'Aug 2025 - Oct 2025',
    role: 'Documentation Staff',
    company: 'Parade Wisuda Oktober ITB 2025',
    location: 'Bandung',
    description: 'Documentation for graduation ceremony.',
  },
  {
    id: 9,
    period: 'Jun 2023 - Dec 2024',
    role: 'Freelance Event Photographer',
    company: 'Freelance',
    location: 'Jakarta',
    description: 'Capturing moments at various events as a freelance photographer.',
  },
  {
    id: 10,
    period: 'Aug 2023 - Aug 2024',
    role: 'Founder & President of Photography Club',
    company: 'SMA Suluh Jakarta',
    location: 'Jakarta',
    description: 'Founded and led the photography club, organizing events and workshops.',
  },
  {
    id: 11,
    period: 'Aug 2023 - Aug 2024',
    role: 'President of Science Club',
    company: 'SMA Suluh Jakarta',
    location: 'Jakarta',
    description: 'Led science club activities and competitions.',
  },
  {
    id: 12,
    period: 'Oct 2022 - Aug 2023',
    role: 'Freelance Portrait Photographer',
    company: 'Freelance',
    location: 'Jakarta',
    description: 'Provided portrait photography services to clients.',
  },
];

const Experience = ({ showAll = false }: { showAll?: boolean }) => {
  const [titleRef, titleVisible] = useAnimation();
  const displayData = showAll ? allExperienceData : allExperienceData.slice(0, 3);

  return (
    <section id="experience" className="experience">
      <div className="experience-container">
        <div
          ref={titleRef}
          className={`experience-header fade-in ${titleVisible ? 'visible' : ''}`}
        >
          <h2 className="section-title">Experience</h2>
          {!showAll && (
            <Link to="/experience" className="see-more-btn">
              See More <span className="arrow">&#8599;</span>
            </Link>
          )}
          {showAll && (
            <Link to="/" className="back-btn">
              <span className="arrow">&#8592;</span> Back to Home
            </Link>
          )}
        </div>
        <div className="timeline">
          {displayData.map((exp, index) => (
            <ExperienceItem key={exp.id} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ExperienceItem = ({ exp, index }: { exp: ExperienceType; index: number }) => {
  const [ref, isVisible] = useAnimation();

  return (
    <div
      ref={ref}
      className={`timeline-item fade-in ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="timeline-marker"></div>
      <div className="timeline-content">
        <span className="timeline-year">{exp.period}</span>
        <h3 className="timeline-degree">{exp.role}</h3>
        <p className="timeline-institution">{exp.company}</p>
        {exp.location && (
          <p className="timeline-location">{exp.location}</p>
        )}
        <p className="timeline-description">{exp.description}</p>
      </div>
    </div>
  );
};

export default Experience;
