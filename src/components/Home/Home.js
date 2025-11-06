import React, { useEffect, useState } from "react";
import styles from "./Home.module.css";
import PropTypes from "prop-types";

function Home({ cardView, song, clearSearch }) {
  const [tracks, setTracks] = useState([]);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState("trending");
  const [loading, setLoading] = useState(true);
  const [searchMessage, setSearchMessage] = useState("");

  // ✅ Fetch category music
  const getMusic = async (category = "trending") => {
    setLoading(true);
    setError(null);
    try {
      let order = "popularity_total";
      if (category === "newest") order = "releasedate_desc";
      else if (category === "top") order = "popularity_week";
      else if (category === "classical") order = "relevance";
      else if (category === "party") order = "downloads_week";

      const res = await fetch(
        `https://api.jamendo.com/v3.0/tracks/?client_id=262ac703&format=json&limit=60&order=${order}`
      );
      const data = await res.json();

      if (res.ok && data.results?.length > 0) {
        setTracks(data.results);
      } else {
        setError("No music found for this category");
      }
    } catch (e) {
      setError("Something went wrong fetching music 🎧");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch searched song
  const getSearchedSong = async (songName) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://api.jamendo.com/v3.0/tracks/?client_id=262ac703&format=json&limit=60&namesearch=${encodeURIComponent(
          songName
        )}`
      );
      const data = await res.json();

      if (res.ok && data.results?.length > 0) {
        setTracks(data.results);
        setSearchMessage(`Showing results for “${songName}”`);
        setTimeout(() => setSearchMessage(""), 3000);
      } else {
        setError("No matching songs found 🔍");
      }
    } catch (e) {
      setError("Error fetching searched song");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Runs when category or search changes
  useEffect(() => {
    if (song && song.trim()) {
      setActiveCategory(null);
      getSearchedSong(song);
    } else {
      getMusic(activeCategory || "trending");
    }
  }, [activeCategory, song]);

  return (
    <>
      {/* ===== Category Bar ===== */}
      <div className={styles.categoryBar}>
        {[
          { id: "trending", icon: "fa-fire", label: "Trending" },
          { id: "newest", icon: "fa-music", label: "New" },
          { id: "top", icon: "fa-star", label: "Top" },
          { id: "classical", icon: "fa-guitar", label: "Classical" },
          { id: "party", icon: "fa-champagne-glasses", label: "Party" },
        ].map((cat) => (
          <div
            key={cat.id}
            className={`${styles.category} ${
              activeCategory === cat.id ? styles.active : ""
            }`}
            onClick={() => {
              // ✅ Clear search and old results when switching category
              if (clearSearch) clearSearch();
              setTracks([]); // clear previous search songs instantly
              setActiveCategory(cat.id);
              setSearchMessage("");
              setError(null);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <i className={`fa-solid ${cat.icon}`}></i>
            <span>{cat.label}</span>
          </div>
        ))}
      </div>

      {/* ===== Search Message ===== */}
      {searchMessage && (
        <p
          style={{
            color: "#00ff99",
            textAlign: "center",
            marginTop: "10px",
            marginBottom: "2rem",
            fontSize: "16px",
          }}
        >
          {searchMessage}
        </p>
      )}

      {/* ===== Music Cards ===== */}
      <div className={styles.container}>
        {loading ? (
          <div className={styles.loaderWrapper}>
            <div className={styles.loader}></div>
            <p className="text-light mt-2">Loading songs...</p>
          </div>
        ) : error ? (
          <h3 style={{ color: "red" }}>{error}</h3>
        ) : (
          <div className={styles.grid}>
            {tracks.map((music) => (
              <div
                className={styles.card}
                key={music.id}
                onClick={() => cardView(music.id)}
              >
                <img
                  src={music.album_image}
                  alt={music.name}
                  className={styles.cardImg}
                />
                <div className={styles.playBtn}>
                  <i className="fa-solid fa-play"></i>
                </div>
                <div className={styles.cardBody}>
                  <p className={styles.cardText}>{music.name}</p>
                  <p className={styles.artist}>{music.artist_name}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

Home.propTypes = {
  cardView: PropTypes.func.isRequired,
  song: PropTypes.string,
  clearSearch: PropTypes.func,
};

export default Home;
