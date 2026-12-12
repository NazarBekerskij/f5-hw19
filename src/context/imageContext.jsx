

import { createContext, useState } from "react";

export const ImagesContext = createContext(null);

export const ImagesProvider = ({children}) => {

  const [images, setImages] = useState(  [
    {
      id: 1,
      tags: "Nature, mountains",
      webformatURL: "https://picsum.photos/id/10/600/400",
      largeImageURL: "https://picsum.photos/id/10/1200/800",
    },
    {
      id: 2,
      tags: "Forest",
      webformatURL: "https://picsum.photos/id/15/600/400",
      largeImageURL: "https://picsum.photos/id/15/1200/800",
    },
    {
      id: 3,
      tags: "Sea",
      webformatURL: "https://picsum.photos/id/16/600/400",
      largeImageURL: "https://picsum.photos/id/16/1200/800",
    },
    {
      id: 4,
      tags: "Mountains",
      webformatURL: "https://picsum.photos/id/29/600/400",
      largeImageURL: "https://picsum.photos/id/29/1200/800",
    },
    {
      id: 5,
      tags: "Beach",
      webformatURL: "https://picsum.photos/id/37/600/400",
      largeImageURL: "https://picsum.photos/id/37/1200/800",
    },
    {
      id: 6,
      tags: "City",
      webformatURL: "https://picsum.photos/id/43/600/400",
      largeImageURL: "https://picsum.photos/id/43/1200/800",
    },
    {
      id: 7,
      tags: "Road",
      webformatURL: "https://picsum.photos/id/56/600/400",
      largeImageURL: "https://picsum.photos/id/56/1200/800",
    },
    {
      id: 8,
      tags: "Dog",
      webformatURL: "https://picsum.photos/id/237/600/400",
      largeImageURL: "https://picsum.photos/id/237/1200/800",
    },
    {
      id: 9,
      tags: "River",
      webformatURL: "https://picsum.photos/id/1015/600/400",
      largeImageURL: "https://picsum.photos/id/1015/1200/800",
    },
    {
      id: 10,
      tags: "Ocean",
      webformatURL: "https://picsum.photos/id/1016/600/400",
      largeImageURL: "https://picsum.photos/id/1016/1200/800",
    },
    {
      id: 11,
      tags: "Waterfall",
      webformatURL: "https://picsum.photos/id/1039/600/400",
      largeImageURL: "https://picsum.photos/id/1039/1200/800",
    },
    {
      id: 12,
      tags: "Lake",
      webformatURL: "https://picsum.photos/id/1043/600/400",
      largeImageURL: "https://picsum.photos/id/1043/1200/800",
    },
  ]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoader, setIsLoader] = useState(false);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);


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