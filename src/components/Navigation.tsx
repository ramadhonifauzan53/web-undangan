import React, { useState, useEffect } from "react";
import { useScrollSpy } from "../hooks/useScrollSpy";
import "./Navigation.css";

interface NavItem {
  id: string;
  label: string;
  icon: string;
}

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const navItems: NavItem[] = [
    { id: "hero", label: "Home", icon: "fa-home" },
    { id: "couple", label: "Mempelai", icon: "fa-heart" },
    { id: "story", label: "Cerita", icon: "fa-book-open" },
    { id: "gallery", label: "Galeri", icon: "fa-images" },
    { id: "event", label: "Acara", icon: "fa-calendar-alt" },
    { id: "location", label: "Lokasi", icon: "fa-map-marker-alt" },
    { id: "rsvp", label: "RSVP", icon: "fa-envelope" },
    { id: "wishes", label: "Ucapan", icon: "fa-comments" },
  ];

  const activeSection = useScrollSpy(navItems.map((item) => item.id));

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsVisible(scrollTop > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Floating Navigation for Mobile */}
      <nav className={`floating-nav ${isVisible ? "visible" : ""}`}>
        <button
          className={`nav-toggle ${isOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <div className={`nav-menu ${isOpen ? "open" : ""}`}>
          <div className="nav-header">
            <h3>Menu Navigasi</h3>
            <button
              className="nav-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close navigation"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          <div className="nav-items">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-item ${
                  activeSection === item.id ? "active" : ""
                }`}
                onClick={() => scrollToSection(item.id)}
              >
                <i className={`fas ${item.icon}`}></i>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Access Buttons */}
        <div className="quick-access">
          <button
            className="quick-btn"
            onClick={() => scrollToSection("rsvp")}
            title="RSVP"
          >
            <i className="fas fa-envelope"></i>
          </button>
          <button
            className="quick-btn"
            onClick={() => scrollToSection("wishes")}
            title="Ucapan"
          >
            <i className="fas fa-heart"></i>
          </button>
        </div>
      </nav>

      {/* Desktop Navigation */}
      <nav className="desktop-nav">
        <div className="nav-container">
          <div className="nav-brand">
            <i className="fas fa-heart"></i>
            <span>Wedding</span>
          </div>

          <div className="nav-links">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-link ${
                  activeSection === item.id ? "active" : ""
                }`}
                onClick={() => scrollToSection(item.id)}
              >
                <i className={`fas ${item.icon}`}></i>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Overlay for mobile menu */}
      {isOpen && (
        <div className="nav-overlay" onClick={() => setIsOpen(false)} />
      )}
    </>
  );
};

export default Navigation;
