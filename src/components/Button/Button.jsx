import { useContext } from "react";
import { ImagesContext } from "../../context/imageContext";
import "./Button.css";

function Button() {
  const { loadMoreImages } = useContext(ImagesContext);

  return (
    <button onClick={loadMoreImages} type="button" className="button">
      Load more
    </button>
  );
}

export default Button;