import React from "react";
import styles from "./About.module.css";

function About() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>About Musis-Explorer</h1>
        <p className={styles.text}>
          Music-Explorer is your ultimate destination for discovering, streaming, and enjoying
          the world’s best music. Powered by the Jamendo API, our platform provides
          instant access to thousands of songs, albums, and artists from across the globe.
        </p>
        <p className={styles.text}>
          Whether you're a music enthusiast, a budding artist, or simply looking for
          the perfect playlist, Music-Explorer delivers a seamless and immersive listening
          experience. Explore trending tracks, search your favorite artists, and enjoy
          high-quality audio, all in one intuitive interface.
        </p>
        <p className={styles.text}>
          Our mission is to connect music lovers with the art they love, offering a
          modern, responsive, and user-friendly web application that makes music
          discovery effortless. Stay updated with the latest releases, find hidden
          gems, and enjoy music anytime, anywhere.
        </p>
        <p className={styles.text}>
          Built and maintained by <strong>Saad Khan</strong>. Check out the source code
          and other projects on my GitHub:{" "}
          <a
            href="https://github.com/saadkhan86"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.githubLink}
          >
            github.com/saadkhan86
          </a>
        </p>
        <p className={styles.text}>
          Join MusicHub today and elevate your music journey.
        </p>
      </div>
    </div>
  );
}

export default About;