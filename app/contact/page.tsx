"use client";

import { useState } from "react";
import { FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";

// Contact info array
const contactInfo = [
  { icon: <FiPhone className="text-blue-600 w-6 h-6" />, title: "Phone", value: "+91 7620657488" },
  { icon: <FiMapPin className="text-blue-600 w-6 h-6" />, title: "Location", value: "Ahmedabad, India" },
  { icon: <FiMail className="text-blue-600 w-6 h-6" />, title: "Email", value: "info@example.com" },
  { icon: <FiClock className="text-blue-600 w-6 h-6" />, title: "Working Hours", value: "Mon - Fri, 9:30 AM - 6:30 PM" },
];

export default function ContactPage() {
  // Form state
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", form);
    // 👉 You can call your API here using fetch/axios
    setForm({ name: "", email: "", message: "" }); // reset form
  };

  return (
    <section className="flex justify-center items-center min-h-screen bg-gray-50 px-6 py-12">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Column: Contact Info */}
        <div className="w-full bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Get in Touch</h2>
          <p className="text-gray-500 mb-6">
            Fill out the form or reach us via the contact details below. We’ll get back to you as soon as possible.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            {contactInfo.map((info, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
              >
                <div>{info.icon}</div>
                <div>
                  <h3 className="font-semibold text-gray-700">{info.title}</h3>
                  <p className="text-gray-500">{info.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="w-full bg-white p-8 rounded-2xl shadow-lg">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="example@email.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                required
                placeholder="Write your message here..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold shadow-md hover:bg-blue-500 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
