import React from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { weddingData } from "../data/data";
import "./CoupleSection.css";

const CoupleSection: React.FC = () => {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section id="couple" className="section couple-section" ref={ref}>
      <div className="container">
        <div
          className={`section-title ${
            isVisible ? "fade-in visible" : "fade-in"
          }`}
        >
          <h2>Mempelai</h2>
          <p>Assalamu'alaikum Warahmatullahi Wabarakatuh</p>
        </div>

        <div className="couple-content">
          <div
            className={`couple-card ${
              isVisible ? "slide-in-left visible" : "slide-in-left"
            }`}
          >
            <div className="couple-image">
              <img
                src={weddingData.couple.groom.photo}
                alt={weddingData.couple.groom.name}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "/assets/images/placeholder-groom.svg";
                }}
              />
              <div className="image-overlay">
                <div className="social-links">
                  {weddingData.couple.groom.social.instagram && (
                    <a
                      href={weddingData.couple.groom.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                    >
                      <i className="fab fa-instagram"></i>
                    </a>
                  )}
                </div>
              </div>
            </div>
            <div className="couple-info">
              <h3>{weddingData.couple.groom.name}</h3>
              <p className="couple-nickname">
                {weddingData.couple.groom.nickname}
              </p>
              <p className="couple-bio">{weddingData.couple.groom.bio}</p>
              <div className="parents-info">
                <p className="parents-title">Putra dari:</p>
                <p>{weddingData.couple.groom.parents.father}</p>
                <p>&</p>
                <p>{weddingData.couple.groom.parents.mother}</p>
              </div>
            </div>
          </div>

          <div
            className={`divider ${isVisible ? "fade-in visible" : "fade-in"}`}
          >
            <div className="divider-icon">
              <i className="fas fa-heart"></i>
            </div>
            <div className="divider-text">&</div>
          </div>

          <div
            className={`couple-card ${
              isVisible ? "slide-in-right visible" : "slide-in-right"
            }`}
          >
            <div className="couple-image">
              <img
                src={weddingData.couple.bride.photo}
                alt={weddingData.couple.bride.name}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "/assets/images/placeholder-bride.svg";
                }}
              />
              <div className="image-overlay">
                <div className="social-links">
                  {weddingData.couple.bride.social.instagram && (
                    <a
                      href={weddingData.couple.bride.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                    >
                      <i className="fab fa-instagram"></i>
                    </a>
                  )}
                </div>
              </div>
            </div>
            <div className="couple-info">
              <h3>{weddingData.couple.bride.name}</h3>
              <p className="couple-nickname">
                {weddingData.couple.bride.nickname}
              </p>
              <p className="couple-bio">{weddingData.couple.bride.bio}</p>
              <div className="parents-info">
                <p className="parents-title">Putri dari:</p>
                <p>{weddingData.couple.bride.parents.father}</p>
                <p>&</p>
                <p>{weddingData.couple.bride.parents.mother}</p>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`couple-message ${
            isVisible ? "fade-in visible" : "fade-in"
          }`}
        >
          <div className="message-card">
            <p className="message-text">
              Merupakan suatu kehormatan dan kebahagiaan bagi kami sekeluarga
              apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa
              restu kepada kedua mempelai dalam acara pernikahan kami.
            </p>
            <p className="signature">
              Terima kasih,
              <br />
              {weddingData.couple.groom.nickname} &{" "}
              {weddingData.couple.bride.nickname}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoupleSection;
