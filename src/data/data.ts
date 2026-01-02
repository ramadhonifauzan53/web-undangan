export const weddingData = {
  couple: {
    groom: {
      name: "Rizky Kurniawan",
      nickname: "Rizky",
      parents: {
        father: "Bapak Sukarjo (Jojo)",
        mother: "Ibu Titin Priatin",
      },
      bio: "Putra pertama dari Bapak Sukarjo dan Ibu Titin Priatin. Seorang ......(opsional ae buat profil).",
      photo: "/assets/images/placeholder-groom.svg",
      social: {
        instagram: "https://instagram.com/",

      },
    },
    bride: {
      name: "Nai ....",
      nickname: "Nai",
      parents: {
        father: "Bapak ....",
        mother: "Ibu ....",
      },
      bio: "Putri kedua dari Bapak ..... dan Ibu .... . Seorang ..... .",
      photo: "/assets/images/placeholder-bride.svg",
      social: {
        instagram: "https://instagram.com/",
      },
    },
  },

  wedding: {
    date: "2026-04-18T08:00:00",
    venue: {
      akad: {
        name: "Masjid Assalam (contoh)",
        address: "Dusun I, Karanglewas Kidul, Kec. Karanglewas, Kabupaten Banyumas",
        time: "08:00 - 10:00 WIB",
        mapsUrl: "https://maps.app.goo.gl/oMHxsZKaRb269G6Q8",
      },
      resepsi: {
        name: "Rumah Mempelai",
        address: "Perumahan Griya Satria Mandalatama, Blok 22 No 10, Kec Karanglewas",
        time: "11:00 - 14:00 WIB",
        mapsUrl: "https://maps.app.goo.gl/FXWohN2wsqo6LbsC8",
      },
    },
  },

  story: [
    {
      id: 1,
      date: "15 Januari 2022",
      title: "Pertemuan Pertama",
      description:
        "Kami bertemu pertama kali (contoh).",
      type: "meeting",
    },
    {
      id: 2,
      date: "14 Februari 2022",
      title: "First Date",
      description:
        "contoh.",
      type: "date",
    },
    {
      id: 3,
      date: "25 Desember 2022",
      title: "Lamaran",
      description:
        "contoh.",
      type: "proposal",
    },
  ],

  gallery: [
    {
      id: 1,
      type: "photo",
      url: "/assets/images/placeholder-photo.svg",
      thumbnail: "/assets/images/placeholder-photo.svg",
      caption: "menyusul",
    },
    {
      id: 2,
      type: "photo",
      url: "/assets/images/placeholder-photo.svg",
      thumbnail: "/assets/images/placeholder-photo.svg",
      caption: "menyusul",
    },
    {
      id: 3,
      type: "video",
      url: "/assets/videos/teaser.mp4",
      thumbnail: "/assets/images/placeholder-video.svg",
      caption: "menyusul",
    },
    {
      id: 4,
      type: "photo",
      url: "/assets/images/placeholder-photo.svg",
      thumbnail: "/assets/images/placeholder-photo.svg",
      caption: "menyusul",
    },
    {
      id: 5,
      type: "photo",
      url: "/assets/images/placeholder-photo.svg",
      thumbnail: "/assets/images/placeholder-photo.svg",
      caption: "menyusul",
    },
    {
      id: 6,
      type: "photo",
      url: "/assets/images/placeholder-photo.svg",
      thumbnail: "/assets/images/placeholder-photo.svg",
      caption: "menyusul",
    },
  ],

  music: {
    url: "/assets/music/Payung Teduh - Akad.mp3",
    title: "Payung Teduh - Akad",
  },

  theme: {
    colors: {
      primary: "#1a365d", // Navy
      secondary: "#d4af37", // Gold
      accent: "#f7fafc", // Light
      text: {
        primary: "#2d3748",
        secondary: "#718096",
      },
    },
    fonts: {
      heading: "'Playfair Display', serif",
      body: "'Inter', sans-serif",
    },
  },

  contact: {
    phone: "+6281234567890",
    email: "rizkykurniawan@gmail.com",
    whatsapp: "+6281234567890",
  },
};

export type WeddingData = typeof weddingData;
