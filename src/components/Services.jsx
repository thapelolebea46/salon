import "./Services.scss";
import { Link } from "react-router-dom";
import {
  FaPaintBrush,
  FaCut,
  FaHandSparkles,
  FaMagic,
  FaLeaf,
  FaArrowRight
} from "react-icons/fa";


const services = [
  {
    title: "Braids",
    path: "/braids",
    icon: <FaCut />,
    description:
      "Professional braiding styles including knotless braids, box braids and protective styles tailored to you."
  },
  {
    title: "Nails",
    path: "/nails",
    icon: <FaHandSparkles />,
    description:
      "Manicures, pedicures, gel nails and nail art using quality products for long-lasting beauty."
  },
  {
    title: "Makeup",
    path: "/makeup",
    icon: <FaPaintBrush />,
    description:
      "Flawless makeup for weddings, events, photoshoots and everyday glam."
  },
  {
    title: "Frontal Installations",
    path: "/frontals",
    icon: <FaMagic />,
    description:
      "Natural-looking frontal installations done with precision and care."
  },
  {
    title: "Dreadlocks",
    path: "/dreadlocks",
    icon: <FaLeaf />,
    description:
      "Dreadlock installations, retouching and maintenance by experienced stylists."
  }
];

const Services = () => {
  return (
    <section className="services">
      <h1 className="services__title">Our Beauty Services</h1>
      <p className="services__subtitle">
        Enhancing your beauty with professional care and style
      </p>

      <div className="services__grid">
        {services.map((service, index) => (
         
         
          <div className="service-card" key={index}>
            <div className="service-card__icon">{service.icon}</div>

            <h3>{service.title}</h3>
            <p>{service.description}</p>

            <Link to={service.path} className="service-card__link">
              See more <FaArrowRight />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
