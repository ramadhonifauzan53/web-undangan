import React from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { weddingData } from "../data/data";
import "./EventSection.css";

const EventSection: React.FC = () => {
  const { ref, isVisible } = useIntersectionObserver();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const addToCalendar = (event: "akad" | "resepsi") => {
    const venue = weddingData.wedding.venue[event];
    const date = new Date(weddingData.wedding.date);

    // Adjust time for resepsi (assuming same day, different time)
    if (event === "resepsi") {
      date.setHours(11, 0, 0, 0);
    } else {
      date.setHours(8, 0, 0, 0);
    }

    const startDate = date.toISOString().replace(/-|:|\.\d\d\d/g, "");
    const endDate = new Date(date.getTime() + 2 * 60 * 60 * 1000)
      .toISOString()
      .replace(/-|:|\.\d\d\d/g, "");

    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Pernikahan%20${
      weddingData.couple.groom.nickname
    }%20%26%20${
      weddingData.couple.bride.nickname
    }&dates=${startDate}/${endDate}&details=${encodeURIComponent(
      `Acara ${event === "akad" ? "Akad Nikah" : "Resepsi"}\n\n${venue.name}\n${
        venue.address
      }\n\n${venue.time}`
    )}&location=${encodeURIComponent(venue.address)}`;

    window.open(googleCalendarUrl, "_blank");
  };

  return (
    <section id="event" className="section event-section" ref={ref}>
      <div className="container">
        <div
          className={`section-title ${
            isVisible ? "fade-in visible" : "fade-in"
          }`}
        >
          <h2>Detail Acara</h2>
          <p>Simak tanggal dan lokasi acara pernikahan kami</p>
        </div>

        <div className="event-date-banner">
          <div
            className={`date-card ${isVisible ? "fade-in visible" : "fade-in"}`}
          >
            <i className="fas fa-calendar-alt"></i>
            <h3>{formatDate(weddingData.wedding.date)}</h3>
          </div>
        </div>

        <div className="events-grid">
          <div
            className={`event-card ${
              isVisible ? "slide-in-left visible" : "slide-in-left"
            }`}
          >
            <div className="event-header">
              <div className="event-icon">
                <i className="fas fa-mosque"></i>
              </div>
              <h3>Akad Nikah</h3>
            </div>

            <div className="event-details">
              <div className="detail-item">
                <i className="fas fa-clock"></i>
                <div>
                  <span className="detail-label">Waktu</span>
                  <span className="detail-value">
                    {weddingData.wedding.venue.akad.time}
                  </span>
                </div>
              </div>

              <div className="detail-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <span className="detail-label">Lokasi</span>
                  <span className="detail-value">
                    {weddingData.wedding.venue.akad.name}
                  </span>
                  <span className="detail-address">
                    {weddingData.wedding.venue.akad.address}
                  </span>
                </div>
              </div>
            </div>

            <div className="event-actions">
              <button
                className="btn btn-outline"
                onClick={() => addToCalendar("akad")}
              >
                <i className="fas fa-calendar-plus"></i>
                Tambah ke Kalender
              </button>
            </div>
          </div>

          <div
            className={`event-card ${
              isVisible ? "slide-in-right visible" : "slide-in-right"
            }`}
          >
            <div className="event-header">
              <div className="event-icon">
                <i className="fas fa-glass-cheers"></i>
              </div>
              <h3>Resepsi</h3>
            </div>

            <div className="event-details">
              <div className="detail-item">
                <i className="fas fa-clock"></i>
                <div>
                  <span className="detail-label">Waktu</span>
                  <span className="detail-value">
                    {weddingData.wedding.venue.resepsi.time}
                  </span>
                </div>
              </div>

              <div className="detail-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <span className="detail-label">Lokasi</span>
                  <span className="detail-value">
                    {weddingData.wedding.venue.resepsi.name}
                  </span>
                  <span className="detail-address">
                    {weddingData.wedding.venue.resepsi.address}
                  </span>
                </div>
              </div>
            </div>

            <div className="event-actions">
              <button
                className="btn btn-outline"
                onClick={() => addToCalendar("resepsi")}
              >
                <i className="fas fa-calendar-plus"></i>
                Tambah ke Kalender
              </button>
            </div>
          </div>
        </div>

        <div
          className={`event-note ${isVisible ? "fade-in visible" : "fade-in"}`}
        >
          <div className="note-card">
            <i className="fas fa-info-circle"></i>
            <p>
              Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
              Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu
              kepada kedua mempelai. Atas kehadiran dan doa restu
              Bapak/Ibu/Saudara/i, kami ucapkan terima kasih.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventSection;
