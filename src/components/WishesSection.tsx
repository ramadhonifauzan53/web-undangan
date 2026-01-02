import React, { useState, useEffect, useRef } from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import {
  WishesForm,
  validateWishes,
  ValidationError,
} from "../utils/validation";
import "./WishesSection.css";

interface Wish {
  id: string;
  name: string;
  message: string;
  timestamp: Date;
}

const WishesSection: React.FC = () => {
  const { ref, isVisible } = useIntersectionObserver();
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [formData, setFormData] = useState<WishesForm>({
    name: "",
    message: "",
  });
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const wishesEndRef = useRef<HTMLDivElement>(null);

  // Load initial wishes (mock data for demo)
  useEffect(() => {
    const mockWishes: Wish[] = [
      {
        id: "1",
        name: "Sarah Johnson",
        message:
          "Selamat atas pernikahan kalian! Semoga menjadi keluarga yang bahagia dan sakinah. Wishing you both a lifetime of love and happiness!",
        timestamp: new Date("2024-11-15T10:30:00"),
      },
      {
        id: "2",
        name: "Ahmad Rahman",
        message:
          "Barakallahu lakuma wa baraka alaikuma wa jama'a bainakuma fi khair. Semoga pernikahan kalian diberkahi Allah.",
        timestamp: new Date("2024-11-14T15:45:00"),
      },
      {
        id: "3",
        name: "Maya Putri",
        message:
          "Congrats on your wedding! Kalian berdua terlihat sangat bahagia. Semoga langgeng sampai maut memisahkan! ❤️",
        timestamp: new Date("2024-11-13T09:20:00"),
      },
    ];
    setWishes(mockWishes);
  }, []);

  const scrollToBottom = () => {
    wishesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [wishes]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field when user starts typing
    setErrors((prev) => prev.filter((error) => error.field !== name));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateWishes(formData);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Add new wish
      const newWish: Wish = {
        id: Date.now().toString(),
        name: formData.name,
        message: formData.message,
        timestamp: new Date(),
      };

      setWishes((prev) => [newWish, ...prev]);

      // Reset form
      setFormData({
        name: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting wish:", error);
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

  const formatDate = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Baru saja";
    if (minutes < 60) return `${minutes} menit yang lalu`;
    if (hours < 24) return `${hours} jam yang lalu`;
    if (days < 7) return `${days} hari yang lalu`;

    return timestamp.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section id="wishes" className="section wishes-section" ref={ref}>
      <div className="container">
        <div
          className={`section-title ${
            isVisible ? "fade-in visible" : "fade-in"
          }`}
        >
          <h2>Ucapan & Doa</h2>
          <p>Berikan ucapan dan doa untuk kedua mempelai</p>
        </div>

        <div
          className={`wishes-content ${
            isVisible ? "slide-in-up visible" : "slide-in-up"
          }`}
        >
          <div className="wishes-form">
            <form onSubmit={handleSubmit} className="form-card">
              <div className="form-header">
                <h3>
                  <i className="fas fa-heart"></i>
                  Tulis Ucapan
                </h3>
                <p>Bagikan doa dan ucapan terbaik Anda</p>
              </div>

              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Nama <span className="required">*</span>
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
                  placeholder="Masukkan nama Anda"
                  required
                />
                {getFieldError("name") && (
                  <span className="error-message">{getFieldError("name")}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Ucapan & Doa <span className="required">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`form-textarea ${
                    getFieldError("message") ? "error" : ""
                  }`}
                  placeholder="Tulis ucapan dan doa untuk kami..."
                  rows={4}
                  maxLength={500}
                  required
                />
                <div className="character-count">
                  {formData.message.length}/500
                </div>
                {getFieldError("message") && (
                  <span className="error-message">
                    {getFieldError("message")}
                  </span>
                )}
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
                      Kirim Ucapan
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          <div className="wishes-list">
            <div className="wishes-header">
              <h3>
                <i className="fas fa-comments"></i>
                Ucapan Tamu
              </h3>
              <span className="wish-count">{wishes.length} ucapan</span>
            </div>

            <div className="wishes-container">
              {wishes.length === 0 ? (
                <div className="empty-wishes">
                  <i className="fas fa-inbox"></i>
                  <p>Belum ada ucapan. Jadilah yang pertama!</p>
                </div>
              ) : (
                <div className="wishes-scroll">
                  {wishes.map((wish) => (
                    <div key={wish.id} className="wish-card">
                      <div className="wish-header">
                        <div className="wish-author">
                          <div className="author-avatar">
                            <i className="fas fa-user"></i>
                          </div>
                          <div className="author-info">
                            <h4>{wish.name}</h4>
                            <span className="wish-time">
                              {formatDate(wish.timestamp)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="wish-content">
                        <p>{wish.message}</p>
                      </div>
                      <div className="wish-actions">
                        <button className="wish-like">
                          <i className="fas fa-heart"></i>
                        </button>
                      </div>
                    </div>
                  ))}
                  <div ref={wishesEndRef} />
                </div>
              )}
            </div>
          </div>
        </div>

        <div
          className={`wishes-footer ${
            isVisible ? "fade-in visible" : "fade-in"
          }`}
        >
          <div className="footer-card">
            <p>
              <i className="fas fa-heart"></i>
              Terima kasih atas semua ucapan dan doa yang telah diberikan.
              Setiap kata menjadi berkah bagi pernikahan kami.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WishesSection;
