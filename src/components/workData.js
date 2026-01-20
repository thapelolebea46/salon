// workData.js

/* =======================
   LERATO – HAIR STYLIST
======================= */
import leratoImg from "./images/Hair Expert.png";
import lerato1 from "./images/lerato/work (1).jpg";
import lerato2 from "./images/lerato/work (2).jpg";
import lerato3 from "./images/lerato/work (3).jpg";
import lerato4 from "./images/lerato/work (4).jpg";
import lerato5 from "./images/lerato/work (5).jpg";
import lerato6 from "./images/lerato/work (6).jpg";
import lerato7 from "./images/lerato/work (7).jpg";
import lerato8 from "./images/lerato/work (8).jpg";

/* =======================
   AYANDA – MAKEUP
======================= */
import ayandaImg from "./images/Makeup Expert.png";
import ayanda1 from "./images/ayanda/work (1).jpg";
import ayanda2 from "./images/ayanda/work (2).jpg";
import ayanda3 from "./images/ayanda/work (3).jpg";
import ayanda4 from "./images/ayanda/work (4).jpg";
import ayanda5 from "./images/ayanda/work (5).jpg";
import ayanda6 from "./images/ayanda/work (6).jpg";
import ayanda7 from "./images/ayanda/work (7).jpg";
import ayanda8 from "./images/ayanda/work (8).jpg";

/* =======================
   NOMVULA – NAILS
======================= */
import nomvulaImg from "./images/Nail Expert.png";
import nomvula1 from "./images/nomvula/work (1).jpg";
import nomvula2 from "./images/nomvula/work (2).jpg";
import nomvula3 from "./images/nomvula/work (3).jpg";
import nomvula4 from "./images/nomvula/work (4).jpg";
import nomvula5 from "./images/nomvula/work (5).jpg";
import nomvula6 from "./images/nomvula/work (6).jpg";
import nomvula7 from "./images/nomvula/work (7).jpg";
import nomvula8 from "./images/nomvula/work (8).jpg";

/* =======================
   THANDIWE – FACIALS
======================= */
import thandiweImg from "./images/Facial Expert.png";
import thandiwe1 from "./images/thandiwe/work (1).jpg";
import thandiwe2 from "./images/thandiwe/work (2).jpg";
import thandiwe3 from "./images/thandiwe/work (3).jpg";
import thandiwe4 from "./images/thandiwe/work (4).jpg";
import thandiwe5 from "./images/thandiwe/work (5).jpg";
import thandiwe6 from "./images/thandiwe/work (6).jpg";
import thandiwe7 from "./images/thandiwe/work (7).jpg";
import thandiwe8 from "./images/thandiwe/work (8).jpg";

/* =======================
   EXPORT DATA
======================= */
export const workData = {
  lerato: {
    name: "Lerato Mokoena",
    role: "Senior Hair Stylist",
    experience: "8+ Years Experience",
    specialty: "Braids, Frontals & Protective Styles",
    phone: "071 555 4321",
    image: leratoImg,
    works: [
      lerato1, lerato2, lerato3, lerato4,
      lerato5, lerato6, lerato7, lerato8
    ]
  },

  ayanda: {
    name: "Ayanda Nkosi",
    role: "Makeup Artist",
    experience: "6+ Years Experience",
    specialty: "Soft Glam, Bridal & Editorial Makeup",
    phone: "072 456 8910",
    image: ayandaImg,
    works: [
      ayanda1, ayanda2, ayanda3, ayanda4,
      ayanda5, ayanda6, ayanda7, ayanda8
    ]
  },

  nomvula: {
    name: "Nomvula Dlamini",
    role: "Nail Technician",
    experience: "7+ Years Experience",
    specialty: "Gel Nails, Acrylics & Nail Art",
    phone: "073 789 1123",
    image: nomvulaImg,
    works: [
      nomvula1, nomvula2, nomvula3, nomvula4,
      nomvula5, nomvula6, nomvula7, nomvula8
    ]
  },

  thandiwe: {
    name: "Thandiwe Khumalo",
    role: "Facial & Skincare Expert",
    experience: "9+ Years Experience",
    specialty: "Facials, Skin Therapy & Treatments",
    phone: "074 998 3344",
    image: thandiweImg,
    works: [
      thandiwe1, thandiwe2, thandiwe3, thandiwe4,
      thandiwe5, thandiwe6, thandiwe7, thandiwe8
    ]
  }
};
