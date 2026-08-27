import useAnimation from '../hooks/useAnimation';
import aboutPhoto from '../assets/Photo2.jpg';
import './About.css';

const About = () => {
  const [headerRef, headerVisible] = useAnimation();
  const [textRef, textVisible] = useAnimation();
  const [photoRef, photoVisible] = useAnimation();

  return (
    <section id="about" className="about">
      <div className="about-container">
        <div
          ref={headerRef}
          className={`about-header fade-in ${headerVisible ? 'visible' : ''}`}
        >
          <h2 className="section-title">About</h2>
          <a href="#contact" className="learn-more-btn">
            Learn More <span className="arrow">&#8599;</span>
          </a>
        </div>
        <div className="about-content">
          <div
            ref={textRef}
            className={`about-text fade-in-left ${textVisible ? 'visible' : ''}`}
          >
            <p>
              I am a Full Stack Website Developer and Freelance Photographer
              based in South Jakarta. Currently pursuing my degree in Electrical
              &amp; Computer Engineering at Institut Teknologi Bandung (ITB).
            </p>
            <p>
              With strong skills in Management, Communication, and Back-End Web
              Development, I am passionate about creating innovative solutions and
              capturing moments through photography.
            </p>
            <div className="skills-grid">
              <div className="skill-item">React</div>
              <div className="skill-item">TypeScript</div>
              <div className="skill-item">Node.js</div>
              <div className="skill-item">Photography</div>
            </div>
          </div>
          <div
            ref={photoRef}
            className={`about-photo-container fade-in-right ${photoVisible ? 'visible' : ''}`}
          >
            <div className="about-photo">
              <img src={aboutPhoto} alt="Agastya Tristan" className="about-image" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
