import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("https://formspree.io/f/xpwjoenp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Error sending message. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
     <div className="min-h-screen bg-gradient-to-br from-[#8B0000] via-[#330000] to-[#111111] py-12 px-4 mt-20">
      <div className="max-w-xl mx-auto">
        <div className="bg-[#0f0f10] border border-yellow-400/10 rounded-2xl shadow-2xl p-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-yellow-400 mb-4 text-center">
            Contact Us
          </h2>
          <p className="text-gray-200 text-center mb-6">
            Have feedback or a question about Red Wings? Send us a message — we check all submissions.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full bg-[#111] border border-[#262626] text-white rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
              required
            />

            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full bg-[#111] border border-[#262626] text-white rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
              required
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows={6}
              className="w-full bg-[#111] border border-[#262626] text-white rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition resize-none"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl shadow-md py-3 font-semibold transition transform active:scale-95"
              style={{
                background:
                  "linear-gradient(90deg, #FFD700 0%, #FFA500 100%)",
                color: "#111",
              }}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          <p className="text-gray-400 text-sm text-center mt-4">
            Created by Hashim Qureshi · Red Wings
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
