import Gallery from '../components/Gallery';
import './Page.css';

const GalleryPage = () => {
  return (
    <div className="page">
      <Gallery showAll={true} />
    </div>
  );
};

export default GalleryPage;
