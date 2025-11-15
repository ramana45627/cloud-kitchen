import React from "react";


const Contact = () => {
  return (
    <section className="contact-section">
      <h2>Contact Us</h2>
      <p>We’d love to serve you! Reach out for orders or custom meal plans.</p>
      <div className="contact-buttons">
        <a href="mailto:cloudkitchen@example.com" className="contact-btn email">✉️ Email Us</a>
        <a href="https://wa.me/919876543210" target="_blank" className="contact-btn whatsapp">💬 WhatsApp</a>
      </div>
    </section>
  );
};

export default Contact;
