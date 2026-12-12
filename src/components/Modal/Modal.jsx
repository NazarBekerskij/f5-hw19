import "./Modal.css";
import { useEffect } from "react";

function Modal({ image, onClose }) {

  useEffect(() => {
    const handleEscClose = (evt) => {
      if (evt.code === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscClose);

    return () => {
      window.removeEventListener("keydown", handleEscClose);
    };
  }, [onClose]);


  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  

  return (
    <div className="overlay" onClick={handleBackdropClick}>
      <div className="modal">
        <img src={image} alt="" />
      </div>
    </div>
  );
}

export default Modal;
