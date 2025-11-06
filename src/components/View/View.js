import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Spinner } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./View.module.css";

function View() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [song, setSong] = useState(null);
  const [loading, setLoading] = useState(true);

  const getView = useCallback(async () => {
    try {
      const res = await fetch(
        `https://api.jamendo.com/v3.0/tracks/?client_id=262ac703&id=${id}&format=json`
      );
      const data = await res.json();
      setSong(data.results[0]);
    } catch (err) {
      console.error("Error fetching song:", err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    getView();
  }, [getView]);

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <Spinner animation="border" variant="success" />
        <span className="text-light ms-3">Loading song...</span>
      </div>
    );
  }

  if (!song) {
    return (
      <div className={styles.errorContainer}>
        <h4>Song not found 😕</h4>
        <Button variant="outline-light" onClick={() => navigate("/home")}>
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={`${styles.card} ${styles.fadeIn}`}>
        <div className={styles.imageContainer}>
          <img
            src={song.album_image}
            alt={song.name}
            className={styles.albumImage}
          />
          <button className={styles.playButton}>
            <i className="fa-solid fa-play text-white"></i>
          </button>
        </div>

        <div className={styles.content}>
          <h4 className={styles.songTitle}>{song.name}</h4>
          <p className={styles.artistName}>{song.artist_name}</p>

          <audio controls className={styles.audioPlayer}>
            <source src={song.audio} type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>

          <div className="d-flex justify-content-center mt-4">
            <Button
              className={styles.backButton}
              onClick={() => navigate("/home")}
            >
              <i className="fa-solid fa-arrow-left me-2"></i>Back
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default View;