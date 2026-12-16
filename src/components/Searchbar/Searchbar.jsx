import "./Searchbar.css";

import {useState, useContext } from "react";
import { ImagesContext } from "../../context/imageContext";


function SearchBar() {

const [value, setValue] = useState("")

 const { searchImages } = useContext(ImagesContext);

 const handleSubmit = (e) => {
    e.preventDefault();

    if(!value.trim())return;

      searchImages(value.trim());
    setValue("")
  } 

return (
    <header className="searchbar">
      <form className="form" onSubmit={handleSubmit}>
        <button type="submit" className="button">
          <span className="buttonLabel">Search</span>
        </button>

        <input
          value={value}
          className="input"
          type="text"
          autoComplete="off"
          autoFocus
          placeholder="Search images and photos"
          onChange={(evt) => setValue(evt.target.value)}
        />
      </form>
    </header>
  );
}

export default SearchBar;