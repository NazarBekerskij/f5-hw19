import "./App.css";
import { useContext } from "react";
import { ImagesContext } from "./context/imageContext";

import SearchBar from "./components/Searchbar/Searchbar";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import Button from "./components/Button/Button";
import Loader from "./components/Loader/Loader";
import Modal from "./components/Modal/Modal";

function App() {
const {
  images,
  selectedImage,
  setSelectedImage,
  isLoader,
  error,
} = useContext(ImagesContext);




  return (
    <>
      <SearchBar/>

      {error && <p>{error}</p>}

      <ImageGallery images={images} />

      {isLoader && <Loader />}

      {images.length > 0 && !isLoader && <Button />}

      {selectedImage && (
        <Modal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </>
  );
}

export default App;