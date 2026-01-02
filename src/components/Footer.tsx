import React from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { weddingData } from "../data/data";
import { footerBg } from "../assets/images";
import "./Footer.css";

const Footer: React.FC = () => {
  const { ref, isVisible } = useIntersectionObserver();

  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer" ref={ref}>
      <div
        className="footer-background"
        style={{ backgroundImage: `url(${footerBg})` }}
      >
        <div className="footer-overlay"></div>
      </div>

      <div className="container">
        <div
          className={`footer-content ${
            isVisible ? "fade-in visible" : "fade-in"
          }`}
        >
          <div className="footer-main">
            <div className="footer-brand">
              <div className="brand-logo">
                <i className="fas fa-heart"></i>
              </div>
              <h3>
                {weddingData.couple.groom.nickname} &{" "}
                {weddingData.couple.bride.nickname}
              </h3>
              <p className="wedding-date">
                {new Date(weddingData.wedding.date).toLocaleDateString(
                  "id-ID",
                  {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }
                )}
              </p>
            </div>

            <div className="footer-sections">
              <div className="footer-section">
                <h4>Terima Kasih</h4>
                <p>
                  Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i, kami ucapkan
                  terima kasih. Semoga Allah membalas kebaikan Anda.
                </p>
              </div>

              <div className="footer-section">
                <h4>Kontak</h4>
                <div className="contact-list">
                  <div className="contact-item">
                    <i className="fas fa-phone"></i>
                    <span>{weddingData.contact.phone}</span>
                  </div>
                  <div className="contact-item">
                    <i className="fas fa-envelope"></i>
                    <span>{weddingData.contact.email}</span>
                  </div>
                  <div className="contact-item">
                    <i className="fab fa-whatsapp"></i>
                    <span>{weddingData.contact.whatsapp}</span>
                  </div>
                </div>
              </div>

              <div className="footer-section">
                <h4>Bagikan</h4>
                <div className="social-links">
                  <button
                    className="social-btn"
                    onClick={() => {
                      const url = window.location.href;
                      const text = `Undangan Pernikahan ${weddingData.couple.groom.name} & ${weddingData.couple.bride.name}`;
                      window.open(
                        `https://wa.me/?text=${encodeURIComponent(
                          text + " " + url
                        )}`,
                        "_blank"
                      );
                    }}
                  >
                    <i className="fab fa-whatsapp"></i>
                  </button>
                  <button
                    className="social-btn"
                    onClick={() => {
                      const url = window.location.href;
                      window.open(
                        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                          url
                        )}`,
                        "_blank"
                      );
                    }}
                  >
                    <i className="fab fa-facebook"></i>
                  </button>
                  <button
                    className="social-btn"
                    onClick={() => {
                      const url = window.location.href;
                      window.open(
                        `https://twitter.com/intent/tweet?url=${encodeURIComponent(
                          url
                        )}&text=${encodeURIComponent(
                          `Undangan Pernikahan ${weddingData.couple.groom.name} & ${weddingData.couple.bride.name}`
                        )}`,
                        "_blank"
                      );
                    }}
                  >
                    <i className="fab fa-twitter"></i>
                  </button>
                  <button
                    className="social-btn"
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      alert("Link undangan telah disalin!");
                    }}
                  >
                    <i className="fas fa-link"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-divider"></div>
            <div className="footer-credits">
              <p>
                © {currentYear} Pernikahan {weddingData.couple.groom.nickname} &{" "}
                {weddingData.couple.bride.nickname}. Dibuat dengan{" "}
                <i className="fas fa-heart"></i> untuk cinta abadi.
              </p>
              <p className="credit-text">
                Powered by Wedding Invitation Digital
              </p>
            </div>

            <button
              className={`back-to-top ${isVisible ? "visible" : ""}`}
              onClick={scrollToTop}
              aria-label="Kembali ke atas"
            >
              <i className="fas fa-arrow-up"></i>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
