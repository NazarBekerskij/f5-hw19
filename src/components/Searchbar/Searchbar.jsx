import "./Searchbar.css";

import {useState } from "react";


function SearchBar({onSubmit}) {

const [value, setValue] = useState("")

 const handleSubmit = (e) => {
    e.preventDefault();

    if(!value.trim())return;

    onSubmit(value.trim())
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