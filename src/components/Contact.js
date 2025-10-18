import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <h2 className="section-title">Contact</h2>
      <div className="contact-inner">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href =
              "mailto:gauravshukla199918@gmail.com?subject=Portfolio Inquiry";
          }}
        >
          <input type="text" placeholder="Your name" required />
          <input type="email" placeholder="Your email" required />
          <textarea placeholder="Your message" required></textarea>
          <button type="submit" className="btn">Send Message</button>
        </form>
        <div className="contact-info">
          <p><b>Email:</b> gauravshukla199918@gmail.com</p>
          <p><b>Phone:</b> +91 8853199918</p>
          <p><b>LinkedIn:</b> abhishek-shukla-8963a32b2</p>
          <p><b>GitHub:</b> abhishekshukla2005</p>
        </div>
      </div>
    </section>
  );
}
