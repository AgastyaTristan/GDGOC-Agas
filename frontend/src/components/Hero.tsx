import useAnimation from '../hooks/useAnimation';
import heroPhoto from '../assets/Photo1.jpg';
import './Hero.css';

const Hero = () => {
  const [titleRef, titleVisible] = useAnimation();
  const [subtitleRef, subtitleVisible] = useAnimation();
  const [photoRef, photoVisible] = useAnimation();

  return (
    <section id="hero" className="hero">
      <div className="hero-bg-effects">
        <div className="glow glow-1"></div>
        <div className="glow glow-2"></div>
        <div className="grid-overlay"></div>
      </div>
      <div className="hero-content">
        <div className="hero-text">
          <div
            ref={titleRef}
            className={`hero-title-wrapper fade-in ${titleVisible ? 'visible' : ''}`}
          >
            <h1 className="hero-title">AGASTYA TRISTAN DHANISWARA</h1>
          </div>
          <div
            ref={subtitleRef}
            className={`hero-subtitle-wrapper fade-in ${subtitleVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '0.2s' }}
          >
            <p className="hero-subtitle">Full Stack Developer & Photographer</p>
            <p className="hero-tagline">
              Undergraduate Electrical & Computer Engineering Student at
              Bandung Institute of Technology
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="hero-btn primary">
                View Projects
              </a>
              <a href="#contact" className="hero-btn secondary">
                Contact Me
              </a>
            </div>
          </div>
        </div>
        <div
          ref={photoRef}
          className={`hero-photo scale-in ${photoVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.4s' }}
        >
          <div className="photo-wrapper">
            <img src={heroPhoto} alt="Agastya Tristan" className="hero-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
