import React from "react";
import { useCountdown } from "../hooks/useCountdown";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { weddingData } from "../data/data";
import { heroBg } from "../assets/images";
import "./HeroSection.css";

const HeroSection: React.FC = () => {
  const countdown = useCountdown(weddingData.wedding.date);
  const { ref, isVisible } = useIntersectionObserver();

  const formatNumber = (num: number): string => {
    return num.toString().padStart(2, "0");
  };

  return (
    <section id="hero" className="hero-section" ref={ref}>
      <div
        className="hero-background"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="hero-overlay"></div>
      </div>

      <div className="hero-content">
        <div
          className={`hero-text ${isVisible ? "fade-in visible" : "fade-in"}`}
        >
          <h1 className="hero-title">The Wedding</h1>

          <div className="hero-names">
            <h2 className="groom-name">{weddingData.couple.groom.name}</h2>
            <span className="ampersand">&</span>
            <h2 className="bride-name">{weddingData.couple.bride.name}</h2>
          </div>

          <p className="hero-date">
            {new Date(weddingData.wedding.date).toLocaleDateString("id-ID", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>

          <div className="hero-quote">
            <p>
              "Dan di antara tanda-tanda kekuasaan-Nya ialah diciptakan-Nya
              untukmu pasangan hidup dari jenismu sendiri supaya kamu merasa
              tenteram kepadanya."
            </p>
            <span className="quote-source">- QS. Ar-Rum: 21</span>
          </div>
        </div>

        <div
          className={`countdown-container ${
            isVisible ? "slide-in-up visible" : "slide-in-up"
          }`}
        >
          <h3 className="countdown-title">Hitung Mundur</h3>
          <div className="countdown-grid">
            <div className="countdown-item">
              <div className="countdown-number">
                {formatNumber(countdown.days)}
              </div>
              <div className="countdown-label">Hari</div>
            </div>
            <div className="countdown-item">
              <div className="countdown-number">
                {formatNumber(countdown.hours)}
              </div>
              <div className="countdown-label">Jam</div>
            </div>
            <div className="countdown-item">
              <div className="countdown-number">
                {formatNumber(countdown.minutes)}
              </div>
              <div className="countdown-label">Menit</div>
            </div>
            <div className="countdown-item">
              <div className="countdown-number">
                {formatNumber(countdown.seconds)}
              </div>
              <div className="countdown-label">Detik</div>
            </div>
          </div>
        </div>

        <div
          className={`hero-actions ${
            isVisible ? "fade-in visible" : "fade-in"
          }`}
        >
          <button
            className="btn btn-primary"
            onClick={() => {
              document
                .getElementById("couple")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Buka Undangan
          </button>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default HeroSection;
