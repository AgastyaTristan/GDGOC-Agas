import type { GalleryImage } from '../interfaces';
import { Link } from 'react-router-dom';
import useAnimation from '../hooks/useAnimation';
import gallery1 from '../assets/Gallery1.jpg';
import gallery2 from '../assets/Gallery2.jpg';
import gallery3 from '../assets/Gallery3.jpg';
import gallery4 from '../assets/Gallery4.jpg';
import './Gallery.css';

const galleryData: GalleryImage[] = [
  {
    id: 1,
    src: gallery1,
    alt: 'Gallery photo 1',
  },
  {
    id: 2,
    src: gallery2,
    alt: 'Gallery photo 2',
    caption: 'Moments',
  },
  {
    id: 3,
    src: gallery3,
    alt: 'Gallery photo 3',
    caption: 'Memories',
  },
  {
    id: 4,
    src: gallery4,
    alt: 'Gallery photo 4',
    caption: 'Experiences',
  },
];

const Gallery = ({ showAll = false }: { showAll?: boolean }) => {
  const [titleRef, titleVisible] = useAnimation();
  const displayData = showAll ? galleryData : galleryData.slice(0, 4);

  return (
    <section id="gallery" className="gallery">
      <div className="gallery-container">
        <div
          ref={titleRef}
          className={`gallery-header fade-in ${titleVisible ? 'visible' : ''}`}
        >
          <div>
            <h2 className="section-title">Gallery</h2>
            <p className="section-subtitle">
              A curated collection of moments and inspirations from my journey.
            </p>
          </div>
          {!showAll && (
            <Link to="/gallery" className="see-more-btn">
              See More <span className="arrow">&#8599;</span>
            </Link>
          )}
          {showAll && (
            <Link to="/" className="back-btn">
              <span className="arrow">&#8592;</span> Back to Home
            </Link>
          )}
        </div>
        <div className="gallery-grid">
          {displayData.map((image, index) => (
            <GalleryItem key={image.id} image={image} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const GalleryItem = ({ image, index }: { image: GalleryImage; index: number }) => {
  const [ref, isVisible] = useAnimation();

  return (
    <div
      ref={ref}
      className={`gallery-item scale-in ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <img src={image.src} alt={image.alt} loading="lazy" />
    </div>
  );
};

export default Gallery;
