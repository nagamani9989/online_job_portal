// src/ResumeForm.js

import React, { useState } from 'react';

const ResumeForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    education: '',
    experience: '',
    skills: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const { name, email, phone, education, experience, skills } = formData;

    if (!name || !email || !phone || !education || !experience || !skills) {
      setMessage('Please fill in all fields.');
      return;
    }

    // Call the onSubmit function with the form data
    onSubmit(formData);
    setMessage('Resume submitted successfully.');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
      <h2>Submit Your Resume</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', marginBottom: '15px' }}>
          <div style={{ marginRight: '10px', flex: 1 }}>
            <label>Name:</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
          </div>
          <div style={{ marginRight: '10px', flex: 1 }}>
            <label>Email:</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
          </div>
          <div style={{ flex: 1 }}>
            <label>Phone:</label>
            <input type="text" name="phone" value={formData.phone} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
          </div>
        </div>
        <div style={{ display: 'flex', marginBottom: '15px' }}>
          <div style={{ marginRight: '10px', flex: 1 }}>
            <label>Education:</label>
            <textarea name="education" value={formData.education} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
          </div>
          <div style={{ marginRight: '10px', flex: 1 }}>
            <label>Experience:</label>
            <textarea name="experience" value={formData.experience} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
          </div>
          <div style={{ flex: 1 }}>
            <label>Skills:</label>
            <textarea name="skills" value={formData.skills} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
          </div>
        </div>
        <button type="submit" style={{ width: '200px', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', alignSelf: 'center' }}>Submit</button>
      </form>
      {message && <p style={{ marginTop: '10px', textAlign: 'center' }}>{message}</p>}
    </div>
  );
};

export default ResumeForm;
