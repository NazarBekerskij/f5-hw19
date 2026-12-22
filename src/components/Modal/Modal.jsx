import "./Modal.css";
import { useEffect, useContext } from "react";
import { ImagesContext } from "../../context/imageContext";

function Modal() {
  const { selectedImage, setSelectedImage } = useContext(ImagesContext);

  useEffect(() => {
    const handleEscClose = (evt) => {
      if (evt.code === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleEscClose);

    return () => {
      window.removeEventListener("keydown", handleEscClose);
    };
  }, [setSelectedImage]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      setSelectedImage(null);
    }
  };

  return (
    <div className="overlay" onClick={handleBackdropClick}>
      <div className="modal">
        <img src={selectedImage} alt="" />
      </div>
    </div>
  );
}

export default Modal;