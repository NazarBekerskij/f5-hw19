import { useContext } from "react";
import { ImagesContext } from "../../context/imageContext";
import "./ImageGalleryItem.css";

function ImageGalleryItem({ image }) {
  const { setSelectedImage } = useContext(ImagesContext);

  return (
    <li
      className="gallery-item"
      onClick={() => setSelectedImage(image.largeImageURL)}
    >
      <img src={image.webformatURL} alt={image.tags} />
    </li>
  );
}

export default ImageGalleryItem;