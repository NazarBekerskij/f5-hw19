import { useContext } from "react";
import { ImagesContext } from "../../context/imageContext";
import "./ImageGalleryItem.css";

function ImageGalleryItem({ image }) {
  const { setSelectedImage } = useContext(ImagesContext);

  const handleClick = () => {
    setSelectedImage(image.largeImageURL);
  };

  return (
    <li className="gallery-item" onClick={handleClick}>
      <img src={image.webformatURL} alt={image.tags} />
    </li>
  );
}

export default ImageGalleryItem;