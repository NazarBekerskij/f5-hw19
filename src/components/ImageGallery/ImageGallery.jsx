import { useContext } from "react";
import { ImagesContext } from "../../context/imageContext";
import ImageGalleryItem from "../ImageGalleryItem/ImageGalleryItem";
import Loader from "../Loader/Loader";
import Button from "../Button/Button";
import "./ImageGallery.css";

function ImageGallery() {
  const { images, isLoader, error } = useContext(ImagesContext);

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <>
      {isLoader && <Loader />}

      <ul className="gallery">
        {images.map((image) => (
          <ImageGalleryItem key={image.id} image={image} />
        ))}
      </ul>

      {images.length > 0 && !isLoader && <Button />}
    </>
  );
}

export default ImageGallery;