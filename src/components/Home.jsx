// Home.jsx
import heroImg from "./images/background.png"; 
import { Link } from "react-router-dom";
import { FaCalendarCheck } from "react-icons/fa";
import "./Home.scss";

const Home = () => {
  return (
    <section className="home">
      <div className="home__hero">
        <img src={heroImg} alt="Salon" />

        <div className="home__overlay">
         <div className="home__glam-box">
  <h1>Welcome to Glamour Salon</h1>
  <p>Experience the ultimate beauty and relaxation.</p>
</div>


          <Link to="/booking" className="home__book-btn">
            <FaCalendarCheck />
            Book an Appointment
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Home;

