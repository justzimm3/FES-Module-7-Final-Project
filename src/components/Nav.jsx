import logo from "../assets/fes-logo.png";

function Nav() {
  return (
    <nav className="nav">
      <div className="logo">
        <img src={logo} alt="" className="logo__img" />
        <div className="logo__title">
          <span>Simplified</span> Flix
        </div>
      </div>

      <form className="search-form">
        <div className="search-form__group">
          <input
            className="search-form__input"
            type="text"
            placeholder="Search movies..."
            aria-label="Search movies"
            required
          />
          <button
            className="search-form__button"
            type="submit"
            aria-label="Search"
          >
            <svg
              className="search-form__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </form>

      <button
        className="theme-toggle"
        type="button"
        aria-label="Toggle dark mode"
        onClick={() => document.body.classList.toggle("dark-theme")}
      >
        <i className="fa-solid fa-circle-half-stroke"></i>
      </button>
    </nav>
  );
}

export default Nav;