import React, { useEffect } from "react";
import "./styles/globals.css";
import HeroSection from "./components/HeroSection";
import CoupleSection from "./components/CoupleSection";
import StorySection from "./components/StorySection";
import GallerySection from "./components/GallerySection";
import EventSection from "./components/EventSection";
import MapSection from "./components/MapSection";
import RSVPSection from "./components/RSVPSection";
import WishesSection from "./components/WishesSection";
import Footer from "./components/Footer";
import Navigation from "./components/Navigation";
import MusicPlayer from "./components/MusicPlayer";
import { weddingData } from "./data/data";

function App() {
  useEffect(() => {
    // Set page title and meta
    document.title = `Undangan Pernikahan ${weddingData.couple.groom.name} & ${weddingData.couple.bride.name}`;

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        `Undangan digital pernikahan ${weddingData.couple.groom.name} & ${
          weddingData.couple.bride.name
        }. ${new Date(weddingData.wedding.date).toLocaleDateString("id-ID", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })}.`
      );
    }

    // Add Font Awesome for icons
    const fontAwesomeLink = document.createElement("link");
    fontAwesomeLink.rel = "stylesheet";
    fontAwesomeLink.href =
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
    document.head.appendChild(fontAwesomeLink);

    // Cleanup
    return () => {
      if (document.head.contains(fontAwesomeLink)) {
        document.head.removeChild(fontAwesomeLink);
      }
    };
  }, []);

  return (
    <div className="App">
      <Navigation />
      <HeroSection />
      <CoupleSection />
      <StorySection />
      <GallerySection />
      <EventSection />
      <MapSection />
      <RSVPSection />
      <WishesSection />
      <Footer />
      <MusicPlayer />
    </div>
  );
}

export default App;
