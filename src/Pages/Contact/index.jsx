import React, {useState} from 'react';
import "./index.css"

const index = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
      });
    
      const [submitted, setSubmitted] = useState(false);
    
      const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
      };
    
      const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Data Submitted:", formData);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000); // Hide message after 3 seconds
        setFormData({ name: "", email: "", message: "" }); // Reset form
      };
  return (
    <div>
      <div className="contact-container">
      <h1>Contact Us</h1>
      <p>Have any questions or feedback? Feel free to reach out!</p>

      {submitted && <p className="success-message">✅ Your message has been sent successfully!</p>}

      <form onSubmit={handleSubmit} className="contact-form">
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Message:</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="5"
          required
        />

        <button type="submit">Send Message</button>
      </form>
    </div>
    </div>
  )
}

export default index;
