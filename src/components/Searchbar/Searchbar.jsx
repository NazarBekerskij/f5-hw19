import "./Searchbar.css";

function SearchBar() {
  return (
    <header className="searchbar">
      <form className="form">
        <button type="submit" className="button">
          <span className="buttonLabel">Search</span>
        </button>

        <input
          className="input"
          type="text"
          autoComplete="off"
          autoFocus
          placeholder="Search images and photos"
        />
      </form>
    </header>
  );
}

export default SearchBar;