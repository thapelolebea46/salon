// About.jsx
import "./About.scss";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaArrowRight } from "react-icons/fa";

import team1 from "./images/Hair Expert.png";
import team2 from "./images/Makeup Expert.png";
import team3 from "./images/Nail Expert.png";
import team4 from "./images/Facial Expert.png";

const About = () => {
  const team = [
    {
      img: team1,
      name: "Lerato Mokoena",
      role: "Hair Specialist",
      phone: "071 234 5678",
      link: "/work/lerato"
    },
    {
      img: team2,
      name: "Ayanda Nkosi",
      role: "Makeup Artist",
      phone: "072 456 8910",
      link: "/work/ayanda"
    },
    {
      img: team3,
      name: "Nomvula Dlamini",
      role: "Nail Technician",
      phone: "073 789 1123",
      link: "/work/nomvula"
    },
    {
      img: team4,
      name: "Thandiwe Khumalo",
      role: "Facial & Skincare Expert",
      phone: "074 998 3344",
      link: "/work/thandiwe"
    }
  ];

  return (
    <section className="about">
      <h2>About Our Salon</h2>
      <p>
        At Glamour Salon, our certified beauty professionals are passionate
        about helping you look and feel your best.
      </p>

      <div className="about__team">
        {team.map((member, i) => (
          <div key={i} className="team-card">
            <img src={member.img} alt={member.name} />

            <h4>{member.name}</h4>
            <span className="team-card__role">{member.role}</span>

            <div className="team-card__phone">
              <FaPhoneAlt />
              <span>{member.phone}</span>
            </div>

            {/* ✅ React Router Link */}
            <Link to={member.link} className="team-card__btn">
              SEE WORK <FaArrowRight />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
