import React, { useState } from 'react';
import AddIcCallIcon from '@mui/icons-material/AddIcCall';

import './css/Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setError('All fields are required.');
      setSuccess('');
      return;
    }

    // Reset messages
    setError('');
    setSuccess('Thank you for contacting us!');

    // Here, you can send the form data to a backend or API
    console.log('Form Data Submitted:', formData);

    // Clear form after submission
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className='contect'>
    <div className="contact-form">
      <h2>Contact Us</h2>


      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Captions</label>
          <textarea
            id="message"
            name="message"
            placeholder="Caption"
            value={formData.message}
            onChange={handleChange}
            rows="4"
          ></textarea>
        </div>

        <button type="submit">Contact Us</button>
      </form>
    </div>
    </div>
    
  );
}

export default Contact;
