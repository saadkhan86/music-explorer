import React, { useEffect, useState } from "react";
import style from "./Navbar.module.css";
import { Link, useLocation } from "react-router-dom";
import PropTypes from "prop-types";

function Navbar({ getSearch, clearSearch }) {
  const location = useLocation();
  const [page, setPage] = useState(null);
  const [isExist, setIsExist] = useState(false);
  const [song, setSong] = useState("");
  const [error, setError] = useState("");

  // Detect current page + login status
  useEffect(() => {
    setPage(location.pathname);
    const localStorageUser = localStorage.getItem("user");
    setIsExist(!!localStorageUser);
  }, [location.pathname]);

  // ✅ Reset search box only when leaving /home
  useEffect(() => {
    if (!location.pathname.startsWith("/home")) {
      setSong("");
      if (clearSearch) clearSearch();
    }
  }, [location.pathname, clearSearch]);

  // Auto-hide error after 2s
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    if (!song.trim()) {
      setError("Please enter a song name");
      return;
    }
    setError("");
    getSearch(song.trim());
  };

  // ✅ When you click a nav link, reset everything
  const handleNavigateClick = () => {
    setSong("");
    if (clearSearch) clearSearch();
  };

  // ✅ Listen to clearSearch trigger and reset local input too
  useEffect(() => {
    // clear search input from Navbar when Home calls clearSearch
    const clear = () => setSong("");
    window.addEventListener("clear-search", clear);
    return () => window.removeEventListener("clear-search", clear);
  }, []);

  // ✅ Helper function to check active link
  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className={`navbar navbar-expand-lg ${style.Navbar}`}>
      <div className="container-fluid px-4">
        <Link
          onClick={handleNavigateClick}
          className={`${style.brand} navbar-brand ${
            isActiveLink("/home") ? style.activeLink : ""
          }`}
          to="/home"
        >
          <i className="fa-solid fa-home"></i>
        </Link>

        {/* Mobile toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {!isExist ? (
              <>
                <li className="nav-item">
                  <Link
                    onClick={handleNavigateClick}
                    className={`nav-link ${style.navLink} ${
                      isActiveLink("/signup") ? style.activeLink : ""
                    }`}
                    to="/signup"
                  >
                    Signup
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    onClick={handleNavigateClick}
                    className={`nav-link ${style.navLink} ${
                      isActiveLink("/login") ? style.activeLink : ""
                    }`}
                    to="/login"
                  >
                    Login
                  </Link>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <Link
                  onClick={handleNavigateClick}
                  className={`nav-link ${style.navLink} ${
                    isActiveLink("/logout") ? style.activeLink : ""
                  }`}
                  to="/logout"
                >
                  Logout
                  </Link>
              </li>
            )}

            <li className="nav-item">
              <Link
                onClick={handleNavigateClick}
                className={`nav-link ${style.navLink} ${
                  isActiveLink("/about") ? style.activeLink : ""
                }`}
                to="/about"
              >
                About
              </Link>
            </li>
          </ul>

          {/* Search visible only on /home */}
          {page === "/home" && (
            <form className="d-flex align-items-center" onSubmit={handleSearch}>
              <input
                className="form-control me-3"
                type="search"
                placeholder="Search your song..."
                aria-label="Search"
                value={song}
                onChange={(e) => setSong(e.target.value)}
              />
              <button className="btn btn-success px-4" type="submit">
                Search
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Error */}
      {error && (
        <p
          style={{
            color: "red",
            fontSize: "14px",
            textAlign: "center",
            marginTop: "5px",
          }}
        >
          {error}
        </p>
      )}
    </nav>
  );
}

Navbar.propTypes = {
  getSearch: PropTypes.func,
  clearSearch: PropTypes.func,
};

export default Navbar;