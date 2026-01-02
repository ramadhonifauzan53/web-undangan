import React, { useState, useRef, useEffect, useCallback } from "react";
import { weddingData } from "../data/data";
import "./MusicPlayer.css";

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Show button after a delay
    const timer = setTimeout(() => {
      setShowButton(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => {
      setIsPlaying(true);
      setIsLoading(false);
    };

    const handlePause = () => {
      setIsPlaying(false);
      setIsLoading(false);
    };

    const handleLoadStart = () => {
      setIsLoading(true);
    };

    const handleCanPlay = () => {
      setIsLoading(false);
    };

    const handleError = () => {
      setIsLoading(false);
      setIsPlaying(false);
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("loadstart", handleLoadStart);
    audio.addEventListener("canplay", handleCanPlay);
    audio.addEventListener("error", handleError);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("loadstart", handleLoadStart);
      audio.removeEventListener("canplay", handleCanPlay);
      audio.removeEventListener("error", handleError);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
      } else {
        // Autoplay policy: require user interaction
        await audio.play();
      }
    } catch (error) {
      console.error("Error playing audio:", error);
      setIsLoading(false);
    }
  };

  const handleUserInteraction = useCallback(async () => {
    if (audioRef.current && !isPlaying && !isLoading) {
      try {
        await audioRef.current.play();
      } catch (error) {
        console.error("Error playing audio:", error);
        setIsLoading(false);
      }
    }
  }, [isPlaying, isLoading]);

  useEffect(() => {
    // Add global click listener for autoplay
    const handleGlobalClick = () => {
      handleUserInteraction();
      // Remove listener after first interaction
      document.removeEventListener("click", handleGlobalClick);
      document.removeEventListener("touchstart", handleGlobalClick);
    };

    document.addEventListener("click", handleGlobalClick);
    document.addEventListener("touchstart", handleGlobalClick);

    return () => {
      document.removeEventListener("click", handleGlobalClick);
      document.removeEventListener("touchstart", handleGlobalClick);
    };
  }, [handleUserInteraction]);

  if (!showButton) return null;

  return (
    <>
      <button
        className={`music-player ${isPlaying ? "playing" : ""} ${
          isLoading ? "loading" : ""
        }`}
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        title={`${weddingData.music.title} - ${isPlaying ? "Pause" : "Play"}`}
      >
        <div className="music-icon">
          {isLoading ? (
            <div className="music-spinner"></div>
          ) : isPlaying ? (
            <i className="fas fa-pause"></i>
          ) : (
            <i className="fas fa-music"></i>
          )}
        </div>
        {isPlaying && (
          <div className="music-waves">
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}
      </button>

      <audio ref={audioRef} src={weddingData.music.url} loop preload="none" />
    </>
  );
};

export default MusicPlayer;
