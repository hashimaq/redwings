// src/pages/Contact.jsx
import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message submitted!"); // Replace with backend later
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-red-50 flex justify-center items-center py-16 px-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 md:p-12">
        <h2 className="text-3xl font-bold text-red-700 mb-6 text-center">
          Contact Us
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Have questions or want to get in touch? Fill out the form below and
          we’ll get back to you soon.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
            required
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
            required
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message"
            className="border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-500 transition h-32 resize-none"
            required
          ></textarea>

          <button
            type="submit"
            className="bg-red-700 text-white py-3 rounded-xl font-semibold hover:bg-red-800 transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
