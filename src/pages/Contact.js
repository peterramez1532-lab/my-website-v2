import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // هنا ترسل البيانات إلى بريد أو backend API
    console.log('Form submitted:', form);
    alert('تم الإرسال بنجاح!');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="contact-form">
      <h1>تواصل معي</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="الاسم"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="البريد الإلكتروني"
          value={form.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="رسالتك"
          value={form.message}
          onChange={handleChange}
          required
        ></textarea>
        <button type="submit">إرسال</button>
      </form>
    </section>
  );
};

export default Contact;
