import { useState } from "react";
import { Outlet } from "react-router-dom";
import reactLogo from "../assets/react.svg";
import viteLogo from "../assets/vite.svg";
import Nav from "./Nav.jsx";

function Layout() {

  const [search, setSearch] = useState(null); // { term, page }
  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sort, setSort] = useState("default");

  function startSearch(term, page) {
    setSearch({ term, page });
    setLoading(true);
    setError("");
  }

  return (
    <>
      <Nav
        search={search}
        startSearch={startSearch}
        setMovies={setMovies}
        setTotalResults={setTotalResults}
        setLoading={setLoading}
        setError={setError}
      />

      <main className="main">
        <Outlet
          context={{
            search,
            startSearch,
            movies,
            totalResults,
            loading,
            error,
            sort,
            setSort,
          }}
        />
      </main>

      <footer>
        <p>Created by Simplified.org. Powered by OMDBapi.</p>
        <p className="footer__tech">
          Built with
          <a href="https://vite.dev" target="_blank">
            <img src={viteLogo} alt="" className="footer__logo" />
            Vite
          </a>
          and
          <a href="https://react.dev" target="_blank">
            <img src={reactLogo} alt="" className="footer__logo" />
            React
          </a>
        </p>
      </footer>
    </>
  );
}

export default Layout;