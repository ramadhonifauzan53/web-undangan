import React, { useState } from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { weddingData } from "../data/data";
import { RSVPForm, validateRSVP, ValidationError } from "../utils/validation";
import "./RSVPSection.css";

const RSVPSection: React.FC = () => {
  const { ref, isVisible } = useIntersectionObserver();
  const [formData, setFormData] = useState<RSVPForm>({
    name: "",
    email: "",
    phone: "",
    guestCount: 1,
    attendance: "",
    message: "",
  });
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "guestCount" ? parseInt(value) || 1 : value,
    }));

    // Clear error for this field when user starts typing
    setErrors((prev) => prev.filter((error) => error.field !== name));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateRSVP(formData);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Here you would normally send the data to your backend
      console.log("RSVP submitted:", formData);

      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        guestCount: 1,
        attendance: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting RSVP:", error);
      setErrors([
        { field: "general", message: "Terjadi kesalahan. Silakan coba lagi." },
      ]);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getFieldError = (fieldName: string) => {
    return errors.find((error) => error.field === fieldName)?.message;
  };

  if (isSubmitted) {
    return (
      <section id="rsvp" className="section rsvp-section" ref={ref}>
        <div className="container">
          <div
            className={`success-message ${
              isVisible ? "fade-in visible" : "fade-in"
            }`}
          >
            <div className="success-card">
              <div className="success-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <h3>Terima Kasih!</h3>
              <p>
                Konfirmasi kehadiran Anda telah kami terima. Kami sangat
                menantikan kehadiran Anda di acara spesial kami.
              </p>
              <button
                className="btn btn-primary"
                onClick={() => setIsSubmitted(false)}
              >
                <i className="fas fa-plus"></i>
                Tambah Konfirmasi Lain
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="rsvp" className="section rsvp-section" ref={ref}>
      <div className="container">
        <div
          className={`section-title ${
            isVisible ? "fade-in visible" : "fade-in"
          }`}
        >
          <h2>RSVP</h2>
          <p>Konfirmasi kehadiran Anda untuk acara spesial kami</p>
        </div>

        <div
          className={`rsvp-content ${
            isVisible ? "slide-in-up visible" : "slide-in-up"
          }`}
        >
          <div className="rsvp-info">
            <div className="info-card">
              <h3>
                <i className="fas fa-envelope-open-text"></i>
                Undangan Digital
              </h3>
              <p>
                Mohon konfirmasi kehadiran Anda melalui form ini. Konfirmasi
                akan sangat membantu kami dalam persiapan acara.
              </p>
              <div className="contact-info">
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
          </div>

          <div className="rsvp-form">
            <form onSubmit={handleSubmit} className="form-card">
              <div className="form-header">
                <h3>Form Konfirmasi</h3>
                <p>Lengkapi data di bawah ini</p>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Nama Lengkap <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`form-input ${
                      getFieldError("name") ? "error" : ""
                    }`}
                    placeholder="Masukkan nama lengkap"
                    required
                  />
                  {getFieldError("name") && (
                    <span className="error-message">
                      {getFieldError("name")}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`form-input ${
                      getFieldError("email") ? "error" : ""
                    }`}
                    placeholder="email@example.com"
                  />
                  {getFieldError("email") && (
                    <span className="error-message">
                      {getFieldError("email")}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">
                    Nomor Telepon
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`form-input ${
                      getFieldError("phone") ? "error" : ""
                    }`}
                    placeholder="08123456789"
                  />
                  {getFieldError("phone") && (
                    <span className="error-message">
                      {getFieldError("phone")}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="guestCount" className="form-label">
                    Jumlah Tamu <span className="required">*</span>
                  </label>
                  <select
                    id="guestCount"
                    name="guestCount"
                    value={formData.guestCount}
                    onChange={handleInputChange}
                    className={`form-select ${
                      getFieldError("guestCount") ? "error" : ""
                    }`}
                    required
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {num} orang
                      </option>
                    ))}
                  </select>
                  {getFieldError("guestCount") && (
                    <span className="error-message">
                      {getFieldError("guestCount")}
                    </span>
                  )}
                </div>

                <div className="form-group full-width">
                  <label htmlFor="attendance" className="form-label">
                    Status Kehadiran <span className="required">*</span>
                  </label>
                  <div className="radio-group">
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="attendance"
                        value="hadir"
                        checked={formData.attendance === "hadir"}
                        onChange={handleInputChange}
                      />
                      <span className="radio-custom"></span>
                      <span className="radio-text">Hadir</span>
                    </label>
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="attendance"
                        value="tidak"
                        checked={formData.attendance === "tidak"}
                        onChange={handleInputChange}
                      />
                      <span className="radio-custom"></span>
                      <span className="radio-text">Tidak Hadir</span>
                    </label>
                  </div>
                  {getFieldError("attendance") && (
                    <span className="error-message">
                      {getFieldError("attendance")}
                    </span>
                  )}
                </div>

                <div className="form-group full-width">
                  <label htmlFor="message" className="form-label">
                    Ucapan & Doa
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="form-textarea"
                    placeholder="Tulis ucapan dan doa untuk kami..."
                    rows={4}
                  />
                </div>
              </div>

              {getFieldError("general") && (
                <div className="error-message general">
                  {getFieldError("general")}
                </div>
              )}

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="loading"></div>
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane"></i>
                      Kirim Konfirmasi
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RSVPSection;
