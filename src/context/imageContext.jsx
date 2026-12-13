import { createContext, useState, useEffect } from "react";
import { getImages } from "../services/pixabayApi";

export const ImagesContext = createContext(null);

export const ImagesProvider = ({children}) => {

  const [images, setImages] = useState([])

  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoader, setIsLoader] = useState(false);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);


  useEffect(() => {
  if (!query) return;

  const fetchImages = async () => {
    try {
      setIsLoader(true);
      setError(null);

      const data = await getImages(query, page);

      setImages((prev) =>
        page === 1 ? data.hits : [...prev, ...data.hits]
      );
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoader(false);
    }
  };

  fetchImages();
}, [query, page]);


  return (
    <ImagesContext.Provider
      value={{
        images,
        setImages,
        query,
        setQuery,
        page,
        setPage,
        isLoader,
        setIsLoader,
        error,
        setError,
        selectedImage,
        setSelectedImage,
      }}
    >
      {children}
    </ImagesContext.Provider>
  );
}