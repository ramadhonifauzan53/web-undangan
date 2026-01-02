export interface RSVPForm {
  name: string;
  email: string;
  phone: string;
  guestCount: number;
  attendance: "hadir" | "tidak" | "";
  message: string;
}

export interface WishesForm {
  name: string;
  message: string;
}

export interface ValidationError {
  field: string;
  message: string;
}

export const validateRSVP = (formData: RSVPForm): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!formData.name.trim()) {
    errors.push({ field: "name", message: "Nama harus diisi" });
  }

  if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.push({ field: "email", message: "Format email tidak valid" });
  }

  if (formData.phone && !/^[0-9+\-\s()]+$/.test(formData.phone)) {
    errors.push({
      field: "phone",
      message: "Format nomor telepon tidak valid",
    });
  }

  if (formData.guestCount < 1 || formData.guestCount > 10) {
    errors.push({
      field: "guestCount",
      message: "Jumlah tamu antara 1-10 orang",
    });
  }

  if (!formData.attendance) {
    errors.push({
      field: "attendance",
      message: "Silakan pilih status kehadiran",
    });
  }

  return errors;
};

export const validateWishes = (formData: WishesForm): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!formData.name.trim()) {
    errors.push({ field: "name", message: "Nama harus diisi" });
  }

  if (!formData.message.trim()) {
    errors.push({ field: "message", message: "Ucapan harus diisi" });
  }

  if (formData.message.length > 500) {
    errors.push({ field: "message", message: "Ucapan maksimal 500 karakter" });
  }

  return errors;
};

export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.startsWith("0")) {
    return "+62" + cleaned.substring(1);
  }
  if (cleaned.startsWith("62")) {
    return "+" + cleaned;
  }
  return phone;
};
