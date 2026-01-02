import React, { useState } from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { weddingData } from "../data/data";
import "./GallerySection.css";

interface GalleryItem {
  id: number;
  type: "photo" | "video";
  url: string;
  thumbnail: string;
  caption: string;
}

const GallerySection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const { ref, isVisible } = useIntersectionObserver();

  const openModal = (item: GalleryItem) => {
    setSelectedItem(item);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setSelectedItem(null);
    document.body.style.overflow = "unset";
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      closeModal();
    }
  };

  return (
    <section id="gallery" className="section gallery-section" ref={ref}>
      <div className="container">
        <div
          className={`section-title ${
            isVisible ? "fade-in visible" : "fade-in"
          }`}
        >
          <h2>Galeri</h2>
          <p>Momen-momen indah dalam perjalanan cinta kami</p>
        </div>

        <div className="gallery-grid">
          {weddingData.gallery.map((item, index) => (
            <div
              key={item.id}
              className={`gallery-item ${
                isVisible ? "fade-in visible" : "fade-in"
              }`}
              style={{ transitionDelay: `${index * 0.1}s` }}
              onClick={() => openModal(item as GalleryItem)}
            >
              <div className="gallery-card">
                <div className="gallery-media">
                  {item.type === "video" ? (
                    <div className="video-thumbnail">
                      <img
                        src={item.thumbnail}
                        alt={item.caption}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "/assets/images/placeholder-video.svg";
                        }}
                      />
                      <div className="play-button">
                        <i className="fas fa-play"></i>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={item.thumbnail}
                      alt={item.caption}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "/assets/images/placeholder-photo.svg";
                      }}
                    />
                  )}
                  <div className="media-overlay">
                    <i
                      className={`fas ${
                        item.type === "video"
                          ? "fa-play-circle"
                          : "fa-search-plus"
                      }`}
                    ></i>
                  </div>
                </div>
                <div className="gallery-caption">
                  <p>{item.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="gallery-note">
          <p className="note-text">
            <i className="fas fa-camera"></i>
            Foto dan video ini adalah kenangan indah yang kami abadikan dalam
            perjalanan cinta kami. Terima kasih sudah menjadi bagian dari kisah
            kami.
          </p>
        </div>
      </div>

      {/* Modal */}
      {selectedItem && (
        <div
          className={`modal ${selectedItem ? "active" : ""}`}
          onClick={closeModal}
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-btn"
              onClick={closeModal}
              aria-label="Close modal"
            >
              <i className="fas fa-times"></i>
            </button>

            <div className="modal-media">
              {selectedItem.type === "video" ? (
                <video
                  controls
                  autoPlay
                  onError={(e) => {
                    console.error("Video loading error:", e);
                  }}
                >
                  <source src={selectedItem.url} type="video/mp4" />
                  Browser Anda tidak mendukung video tag.
                </video>
              ) : (
                <img
                  src={selectedItem.url}
                  alt={selectedItem.caption}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "/assets/images/placeholder-photo.svg";
                  }}
                />
              )}
            </div>

            <div className="modal-caption">
              <p>{selectedItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
