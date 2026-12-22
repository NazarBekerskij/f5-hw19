import "./App.css";
import { useContext, useCallback } from "react";
import { ImagesContext } from "./context/imageContext";

import SearchBar from "./components/Searchbar/Searchbar";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import Modal from "./components/Modal/Modal";

function App() {
  const { selectedImage, setSelectedImage } = useContext(ImagesContext);

  const handleClose = useCallback(() => {
    setSelectedImage(null);
  }, [setSelectedImage]);

  return (
    <>
      <SearchBar />
      <ImageGallery />

      {selectedImage && (
        <Modal image={selectedImage} onClose={handleClose} />
      )}
    </>
  );
}

export default App;