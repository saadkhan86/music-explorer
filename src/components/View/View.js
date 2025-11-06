import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Spinner } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function View() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [song, setSong] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ useCallback ensures this function doesn't change on every render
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

  // ✅ Properly placed useEffect
  useEffect(() => {
    getView();
  }, [getView]);

  // ============================
  // UI Rendering Section
  // ============================

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" variant="success" />
        <span className="text-light ms-3">Loading song...</span>
      </div>
    );
  }

  if (!song) {
    return (
      <div className="text-center text-white mt-5">
        <h4>Song not found 😕</h4>
        <Button variant="outline-light" onClick={() => navigate("/")}>
          Back
        </Button>
      </div>
    );
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background:
          "radial-gradient(circle at top left, #0f2027, #203a43, #2c5364)",
        color: "#fff",
      }}
    >
      <div
        className="fadeIn"
        style={{
          width: "340px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          overflow: "hidden",
          transition: "0.3s",
        }}
      >
        <div
          style={{
            position: "relative",
            overflow: "hidden",
          }}
        >
          <img
            src={song.album_image}
            alt={song.name}
            style={{
              width: "100%",
              height: "250px",
              objectFit: "cover",
              transition: "0.4s ease",
              filter: "brightness(0.9)",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.filter = "brightness(1.1)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.filter = "brightness(0.9)")
            }
          />
          <div
            style={{
              position: "absolute",
              bottom: "15px",
              right: "15px",
              background: "#1db954",
              borderRadius: "50%",
              width: "60px",
              height: "60px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 20px rgba(29,185,84,0.6)",
              cursor: "pointer",
              transition: "0.3s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.1)")
            }
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <i className="fa-solid fa-play text-white fs-4"></i>
          </div>
        </div>

        <div className="p-4 text-center">
          <h4 style={{ fontWeight: "600" }}>{song.name}</h4>
          <p style={{ opacity: "0.6", marginBottom: "1rem" }}>
            {song.artist_name}
          </p>

          <audio
            controls
            style={{
              width: "100%",
              borderRadius: "10px",
              outline: "none",
              background: "transparent",
            }}
          >
            <source src={song.audio} type="audio/mpeg" />
          </audio>

          <div className="d-flex justify-content-center mt-4">
            <Button
              variant="success"
              onClick={() => navigate("/")}
              style={{
                borderRadius: "25px",
                padding: "10px 28px",
                fontWeight: "600",
                backgroundColor: "#1db954",
                border: "none",
                transition: "0.3s ease",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = "#e52929ff")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = "#1db954")
              }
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
