import React from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { weddingData } from "../data/data";
import "./StorySection.css";

const StorySection: React.FC = () => {
  const { ref, isVisible } = useIntersectionObserver();

  const getStoryIcon = (type: string) => {
    switch (type) {
      case "meeting":
        return "fa-hand-holding-heart";
      case "date":
        return "fa-heart";
      case "proposal":
        return "fa-ring";
      default:
        return "fa-heart";
    }
  };

  return (
    <section id="story" className="section story-section" ref={ref}>
      <div className="container">
        <div
          className={`section-title ${
            isVisible ? "fade-in visible" : "fade-in"
          }`}
        >
          <h2>Cerita Kami</h2>
          <p>Perjalanan cinta yang membawa kami bersama</p>
        </div>

        <div className="story-timeline">
          {weddingData.story.map((story, index) => (
            <div
              key={story.id}
              className={`story-item ${
                index % 2 === 0 ? "story-left" : "story-right"
              } ${isVisible ? "fade-in visible" : "fade-in"}`}
              style={{ transitionDelay: `${index * 0.2}s` }}
            >
              <div className="story-content">
                <div className="story-icon">
                  <i className={`fas ${getStoryIcon(story.type)}`}></i>
                </div>
                <div className="story-card">
                  <div className="story-date">{story.date}</div>
                  <h3 className="story-title">{story.title}</h3>
                  <p className="story-description">{story.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`story-quote ${isVisible ? "fade-in visible" : "fade-in"}`}
        >
          <div className="quote-card">
            <i className="fas fa-quote-left quote-icon"></i>
            <p className="quote-text">
              "Cinta bukan tentang saling menatap satu sama lain, tetapi tentang
              bersama-sama melihat ke arah yang sama."
            </p>
            <p className="quote-author">- Antoine de Saint-Exupéry</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
