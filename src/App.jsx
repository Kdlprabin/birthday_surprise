import "./App.css";
import { useState, useRef, useEffect } from "react";

import Sanu_Closeup_Image from "./photo/sanu_closeup.jpg";

import Image1 from "./photo/photo_1.jpeg";
import Image2 from "./photo/photo_2.jpeg";
import Image3 from "./photo/photo_3.jpeg";
import Image4 from "./photo/photo_4.jpeg";
import Image5 from "./photo/photo_5.jpeg";
import Image6 from "./photo/photo_6.jpeg";
import Image7 from "./photo/photo_7.jpeg";
import Image8 from "./photo/photo_8.jpeg";
import Image9 from "./photo/photo_9.jpeg";
import Image10 from "./photo/photo_10.jpeg";
import Image11 from "./photo/photo_11.jpeg";
import Image12 from "./photo/photo_12.jpeg";
import Image13 from "./photo/photo_13.jpeg";
import Image14 from "./photo/photo_14.jpeg";
import Image15 from "./photo/photo_15.jpeg";

const images = [
  Image1, Image2, Image3, Image4, Image5,
  Image6, Image7, Image8, Image9, Image10,
  Image11, Image12, Image13, Image14, Image15,
];

// Duplicate for seamless scroll
const reelImages = [...images, ...images];

const SurpriseSection = () => {
  return (
    <>
      <div className="container">
        {reelImages.map((image, index) => (
          <div className="card" key={index}>
            <img src={image} alt={`memory-${index}`} />
          </div>
        ))}
      </div>

      <section className="Surprise_text">
        <h1>🎉 Happy Birthday My Love 🎉</h1>
        <p>
          May your smile never fade, may your dreams come true,
          and may I always be the reason you feel loved and safe.
          <br /><br />
          I love you — today, tomorrow, forever ❤️
        </p>
        <div className="heart">💖</div>
      </section>
    </>
  );
};

function App() {
  const [showSurprise, setShowSurprise] = useState(false);
  const audioRef = useRef(null);
  const [musicStarted, setMusicStarted] = useState(false);

  // Start music on first click/tap
  useEffect(() => {
    const startMusic = () => {
      if (!musicStarted && audioRef.current) {
        audioRef.current.volume = 0.4;
        audioRef.current.play();
        setMusicStarted(true);
      }
      document.removeEventListener("click", startMusic);
    };

    document.addEventListener("click", startMusic);
    return () => document.removeEventListener("click", startMusic);
  }, [musicStarted]);

  return (
    <>
      {!showSurprise ? (
        <>
          <section>
            <h1>Hey My Love 💕</h1>
            <p>
              This page exists for only one reason — <b>you</b>.
              Every line, every color, every heartbeat here
              is made with love, just for you.
            </p>
            <div className="heart">❤️</div>
          </section>

          <section>
            <h1>You Mean Everything to Me</h1>
            <img src={Sanu_Closeup_Image} alt="My Love" />
            <p>
              You are my happiness, my peace, my favorite thought every single day.
              Life feels warmer, brighter, and more beautiful because you exist.
            </p>
          </section>

          <section>
            <h1>Today Is Special 🎂</h1>
            <p>
              On this day, the world became more beautiful because <b>you were born</b>.
              I wish I could give you everything you deserve — but for now,
              I give you my heart.
            </p>
            <button className="btn" onClick={() => setShowSurprise(true)}>
              Click for Your Surprise 💝
            </button>
          </section>
        </>
      ) : (
        <SurpriseSection audioRef={audioRef} />
      )}
    </>
  );
}

export default App;
