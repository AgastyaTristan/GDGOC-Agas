import type { Education as EducationType } from '../interfaces';
import useAnimation from '../hooks/useAnimation';
import './Education.css';

const educationData: EducationType[] = [
  {
    year: 'Jul 2025 - Present',
    institution: 'Institut Teknologi Bandung',
    degree: 'Information Systems and Technology',
    description: 'Pursuing undergraduate degree in computer engineering at one of Indonesia\'s top universities.',
  },
  {
    year: 'Sep 2022 - Apr 2023',
    institution: 'Binar Academy',
    degree: 'Full Stack Web Development',
    description: 'Completed intensive bootcamp program covering full stack web development.',
  },
  {
    year: '2022 - 2025',
    institution: 'SMA Suluh Jakarta',
    degree: 'Science',
    description: 'Completed high school education with focus on science and technology.',
  },
];

const Education = () => {
  const [titleRef, titleVisible] = useAnimation();

  return (
    <section id="education" className="education">
      <div className="education-container">
        <div
          ref={titleRef}
          className={`fade-in ${titleVisible ? 'visible' : ''}`}
        >
          <h2 className="section-title">Education</h2>
        </div>
        <div className="timeline">
          {educationData.map((edu, index) => (
            <TimelineItem key={index} edu={edu} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TimelineItem = ({ edu, index }: { edu: EducationType; index: number }) => {
  const [ref, isVisible] = useAnimation();

  return (
    <div
      ref={ref}
      className={`timeline-item fade-in ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <div className="timeline-marker"></div>
      <div className="timeline-content">
        <span className="timeline-year">{edu.year}</span>
        <h3 className="timeline-degree">{edu.degree}</h3>
        <p className="timeline-institution">{edu.institution}</p>
        <p className="timeline-description">{edu.description}</p>
      </div>
    </div>
  );
};

export default Education;
