
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HeroSection.css";
import { Button } from "../Button";
import { ImPlay } from "react-icons/im";
import RockVid from "../../videos/rock-n-roll-pies.mp4";
import MobileVid from "../../videos/pies-mobile-video.mp4";

function HeroSection() {
  const navigate = useNavigate();
  const [videoSrc, setVideoSrc] = useState(RockVid);

  useEffect(() => {
    const updateVideoSrc = () => {
      if (window.innerWidth < 600) {
        setVideoSrc(MobileVid);
      } else {
        setVideoSrc(RockVid);
      }
    };

    updateVideoSrc();
    window.addEventListener("resize", updateVideoSrc);
    return () => window.removeEventListener("resize", updateVideoSrc);
  }, []);

  const handleWatchTrailer = () => {
    navigate("/video");
  };

  return (
    <div className="hero-container">
      <video src={videoSrc} autoPlay loop muted />
      <h1>Rock n Roll Pie Kitchen</h1>
      <p>I wanna Rock and Eat Pies All Night</p>
      <div className="hero-btns">
        <Button
          className="btns"
          buttonStyle="btn--outline"
          buttonSize="btn--large"
          to="/contact"
        >
          Reach Out
        </Button>
        <Button
          className="btns"
          buttonStyle="btn--primary"
          buttonSize="btn--large"
          to="/video"
          onClick={handleWatchTrailer}
        >
          Watch Trailer <ImPlay className="play-icon" />
        </Button>
      </div>
    </div>
  );
}

export default HeroSection;