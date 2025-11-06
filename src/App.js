import { useEffect, useState } from "react";
import "./App.css";
import Home from "./components/Home/Home";
import Navbar from "./components/Navbar/Navbar.js";
import "bootstrap/dist/css/bootstrap.min.css";
import View from "./components/View/View.js";
import { Navigate, Route, Routes, useNavigate, useLocation } from "react-router-dom";
import Login from "./components/Login/Login.js";
import Signup from "./components/Signup/Signup.js";
import Logout from "./components/Logout/Logout.js";
import About from "./components/About/About.js";

function App() {
  const [song, setSong] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ clears the search box and search results
  const clearSearch = () => {
    setSong("");
  };

  // ✅ detect page change — clear search if not on /home
  useEffect(() => {
    if (location.pathname !== "/home") {
      clearSearch();
    }
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.background = "var(--bs-gray-800)";
  }, []);

  const cardView = (id) => {
    navigate(`/home/${id}`);
  };

  const getSearch = (songName) => {
    setSong(songName);
  };

  return (
    <>
      <Navbar getSearch={getSearch} clearSearch={clearSearch} song={song} />
      <div className="container" style={{ minHeight: "100vh", minWidth: "100%" }}>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home cardView={cardView} song={song} clearSearch={clearSearch}/>} />
          <Route path="/home/:id" element={<View />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
