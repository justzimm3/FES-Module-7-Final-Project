import { useState } from "react";
import { Outlet } from "react-router-dom";
import reactLogo from "../assets/react.svg";
import viteLogo from "../assets/vite.svg";
import Nav from "./Nav.jsx";

function Layout() {

  const [search, setSearch] = useState(null); // { term, page }

  function startSearch(term, page) {
    setSearch({ term, page });
  }

  return (
    <>
      <Nav startSearch={startSearch} />

      <main className="main">
        <Outlet context={{ search }} />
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