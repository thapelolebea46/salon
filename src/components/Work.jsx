import "./Work.scss";
import { workData } from "./workData";
import { FaPhoneAlt } from "react-icons/fa";

const Work = ({ stylist }) => {
  const data = workData[stylist];
  if (!data) return null;

  return (
    <section className="work">
      {/* Stylist Info */}
      <div className="work__header">
        <img src={data.image} alt={data.name} />
        <div className="work__info">
          <h2>{data.name}</h2>
          <span>{data.role}</span>
          <p>{data.specialty}</p>
          <small>{data.experience}</small>

          <div className="phone">
            <FaPhoneAlt />
            <span>{data.phone}</span>
          </div>
        </div>
      </div>

      {/* Work Gallery */}
      <div className="work__gallery">
        <h3>Selected Work</h3>

        <div className="work__grid">
          {data.works.slice(0, 8).map((img, i) => (
            <div key={i} className="work__item">
              <img src={img} alt={`Work ${i + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
