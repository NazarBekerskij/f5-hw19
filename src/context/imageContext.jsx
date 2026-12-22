import { createContext, useCallback, useMemo, useState } from "react";

export const ImagesContext = createContext(null);

export const ImagesProvider = ({ children }) => {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoader, setIsLoader] = useState(false);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const searchImages = useCallback(async (searchQuery) => {
    setIsLoader(true);
    setError(null);
    setImages([]);
    setQuery(searchQuery);
    setPage(1);

    try {
      const API_KEY = import.meta.env.VITE_API_KEY;

      const params = new URLSearchParams({
        key: API_KEY,
        q: searchQuery,
        page: 1,
        image_type: "photo",
        orientation: "horizontal",
        per_page: 12,
      });

      const res = await fetch(`https://pixabay.com/api/?${params}`);

      if (!res.ok) {
        throw new Error("Помилка завантаження зображень");
      }

      const data = await res.json();

      setImages(data.hits);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoader(false);
    }
  }, []);

  const loadMoreImages = useCallback(async () => {
    if (isLoader || !query) return;

    const nextPage = page + 1;

    setIsLoader(true);
    setError(null);

    try {
      const API_KEY = import.meta.env.VITE_API_KEY;

      const params = new URLSearchParams({
        key: API_KEY,
        q: query,
        page: nextPage,
        image_type: "photo",
        orientation: "horizontal",
        per_page: 12,
      });

      const res = await fetch(`https://pixabay.com/api/?${params}`);

      if (!res.ok) {
        throw new Error("Помилка завантаження зображень");
      }

      const data = await res.json();

      setImages((prevImages) => [...prevImages, ...data.hits]);
      setPage(nextPage);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoader(false);
    }
  }, [isLoader, query, page]);

    const contextValue = useMemo(() => {
    return {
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
      searchImages,
      loadMoreImages,
    };
  }, [
    images,
    query,
    page,
    isLoader,
    error,
    selectedImage,
    searchImages,
    loadMoreImages,
  ]);

  return (
    <ImagesContext.Provider value={contextValue}>
      {children}
    </ImagesContext.Provider>
  );
};