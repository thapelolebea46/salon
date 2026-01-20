// Contact.jsx
import "./Contact.scss";

const Contact = () => {
  return (
    <section className="contact">
      <h2>Contact Us</h2>
      <p>Reach out to us for appointments or inquiries!</p>
      <div className="contact__details">
        <div className="contact-card">
          <h4>Phone</h4>
          <p>+27 123 456 7890</p>
        </div>
        <div className="contact-card">
          <h4>Email</h4>
          <p>info@glamoursalon.co.za</p>
        </div>
        <div className="contact-card">
          <h4>Address</h4>
          <p>456 Beauty Street, Johannesburg, South Africa</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
