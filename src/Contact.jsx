import { useState } from "react";
import emailjs from "@emailjs/browser";
import Footer from "./Footer";

const Contact = ({ info }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
     await emailjs.send(
  import.meta.env.VITE_EMAILJS_SERVICE_ID,
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  {
    from_name: formData.name,
    to_name: "Psalmer",
    from_email: formData.email,
    to_email: import.meta.env.VITE_CONTACT_EMAIL,
    message: formData.message,
  },
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
);

      alert("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
   } catch (error) {
  console.error("EmailJS error:", error);
  alert("Failed to send message. Please try again.");
} finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="page">
      <h1>Contact</h1>

      <div>
        <h2 className="heading">Let's Talk here</h2>
        <p className="description">
          Are you looking for an employee who can help you build simple or
          complex systems? Contact me here.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          type="text"
          className="input"
          placeholder="Lebron James"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          className="input"
          placeholder="Lebron@gmail.com"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          className="input"
          rows="4"
          placeholder="Share your thoughts here..."
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn" disabled={isLoading}>
          {isLoading ? "Sending..." : "Send"}
        </button>
      </form>
      <Footer />
    </section>
  );
};

export default Contact;
