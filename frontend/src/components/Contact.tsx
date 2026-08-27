import useAnimation from '../hooks/useAnimation';
import contactPhoto from '../assets/Photo3.jpg';
import './Contact.css';

const Contact = () => {
  const [titleRef, titleVisible] = useAnimation();
  const [contentRef, contentVisible] = useAnimation();

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <div
          ref={titleRef}
          className={`fade-in ${titleVisible ? 'visible' : ''}`}
        >
          <h2 className="contact-title">CONTACT ME</h2>
        </div>
        <div
          ref={contentRef}
          className={`contact-content fade-in ${contentVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.2s' }}
        >
          <div className="contact-info">
            <p className="contact-description">
              Have a project in mind or want to collaborate? Let's connect and create
              something amazing together.
            </p>
            <div className="contact-links">
              <a href="mailto:agastya1203@gmail.com" className="contact-link">
                <span className="link-label">Email</span>
                <span className="link-value">agastya1203@gmail.com</span>
              </a>
              <a className="contact-link">
                <span className="link-label">Phone</span>
                <span className="link-value">+6285719846846</span>
              </a>
              <a href="https://linkedin.com/in/agasss" className="contact-link" target="_blank" rel="noopener noreferrer">
                <span className="link-label">LinkedIn</span>
                <span className="link-value">linkedin.com/in/agasss</span>
              </a>
              <a href="https://github.com/AgastyaTristan" className="contact-link" target="_blank" rel="noopener noreferrer">
                <span className="link-label">GitHub</span>
                <span className="link-value">github.com/AgastyaTristan</span>
              </a>
            </div>
          </div>
          <div className="contact-photo-area">
            <div className="contact-photo">
              <img src={contactPhoto} alt="Agastya Tristan" className="contact-image" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
