import React, { useState } from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { weddingData } from "../data/data";
import "./MapSection.css";

const MapSection: React.FC = () => {
  const [activeMap, setActiveMap] = useState<"akad" | "resepsi">("akad");
  const { ref, isVisible } = useIntersectionObserver();

  const openInMaps = (url: string) => {
    window.open(url, "_blank");
  };

  const getDirections = (address: string) => {
    const encodedAddress = encodeURIComponent(address);
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;
    window.open(googleMapsUrl, "_blank"); //ALAMAT MASUK SINI
  };

  return (
    <section id="location" className="section map-section" ref={ref}>
      <div className="container">
        <div
          className={`section-title ${
            isVisible ? "fade-in visible" : "fade-in"
          }`}
        >
          <h2>Lokasi Acara</h2>
          <p>Temukan kami di peta untuk kemudahan akses</p>
        </div>

        <div
          className={`map-tabs ${isVisible ? "fade-in visible" : "fade-in"}`}
        >
          <button
            className={`tab-btn ${activeMap === "akad" ? "active" : ""}`}
            onClick={() => setActiveMap("akad")}
          >
            <i className="fas fa-mosque"></i>
            Akad Nikah
          </button>
          <button
            className={`tab-btn ${activeMap === "resepsi" ? "active" : ""}`}
            onClick={() => setActiveMap("resepsi")}
          >
            <i className="fas fa-glass-cheers"></i>
            Resepsi
          </button>
        </div>

        <div
          className={`map-content ${
            isVisible ? "slide-in-up visible" : "slide-in-up"
          }`}
        >
          <div className="map-info">
            <div className="venue-card">
              <div className="venue-header">
                <div className="venue-icon">
                  <i
                    className={`fas ${
                      activeMap === "akad" ? "fa-mosque" : "fa-glass-cheers"
                    }`}
                  ></i>
                </div>
                <div className="venue-title">
                  <h3>{activeMap === "akad" ? "Akad Nikah" : "Resepsi"}</h3>
                  <p>{weddingData.wedding.venue[activeMap].name}</p>
                </div>
              </div>

              <div className="venue-details">
                <div className="detail-row">
                  <i className="fas fa-clock"></i>
                  <span>{weddingData.wedding.venue[activeMap].time}</span>
                </div>
                <div className="detail-row">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>{weddingData.wedding.venue[activeMap].address}</span>
                </div>
              </div>

              <div className="map-actions">
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    openInMaps(weddingData.wedding.venue[activeMap].mapsUrl)
                  }
                >
                  <i className="fas fa-map"></i>
                  Buka di Peta
                </button>
                <button
                  className="btn btn-outline"
                  onClick={() =>
                    getDirections(weddingData.wedding.venue[activeMap].address)
                  }
                >
                  <i className="fas fa-directions"></i>
                  Petunjuk Arah
                </button>
              </div>
            </div>
          </div>

          <div className="map-container">
            <div className="map-frame">
              <iframe
                src={weddingData.wedding.venue[activeMap].mapsUrl.replace(
                  "maps.google.com/?q=",
                  "maps.google.com/maps?q=&output=embed&z=15"
                )}
                title={`${
                  activeMap === "akad" ? "Lokasi Akad Nikah" : "Lokasi Resepsi"
                }`}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div
          className={`location-tips ${
            isVisible ? "fade-in visible" : "fade-in"
          }`}
        >
          <div className="tips-card">
            <h4>
              <i className="fas fa-info-circle"></i>
              Tips Lokasi
            </h4>
            <ul>
              <li>
                <i className="fas fa-car"></i>
                <span>Area parkir tersedia di lokasi acara</span>
              </li>
              <li>
                <i className="fas fa-wheelchair"></i>
                <span>Aksesibel untuk penyandang disabilitas</span>
              </li>
              <li>
                <i className="fas fa-cloud-sun"></i>
                <span>Direkomendasikan untuk datang 15 menit lebih awal</span>
              </li>
              <li>
                <i className="fas fa-shield-alt"></i>
                <span>Keamanan dan protokol kesehatan diterapkan</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
