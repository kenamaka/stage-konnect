"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState<{
    type: "success" | "error" | "";
    message: string;
  }>({
    type: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setStatus({
      type: "",
      message: "",
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setStatus({
        type: "success",
        message: "Message sent successfully!",
      });

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error: any) {
      setStatus({
        type: "error",
        message: error.message || "Failed to send message",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-white py-20 px-6 lg:px-16 pb-6 pt-14 mt-16"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-[#02025f] mb-4">
            Contact Us
          </h2>

          <p className="text-lg text-gray-700 mb-8">
            Have questions, suggestions, or want to get involved? Reach out —
            we’d love to hear from you.
          </p>

          <div className="space-y-6 text-gray-700">
            <div className="flex items-center gap-4">
              <div className="bg-[#02025f]/10 p-3 rounded-full">
                <FiMapPin size={22} className="text-[#02025f]" />
              </div>

              <p>Sp 41, Apo Resettlement, Abuja, Nigeria.</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-[#02025f]/10 p-3 rounded-full">
                <FiMail size={22} className="text-[#02025f]" />
              </div>

              <p>stagekonnectinfo@gmail.com</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-[#02025f]/10 p-3 rounded-full">
                <FiPhone size={22} className="text-[#02025f]" />
              </div>

              <p>+234 810 801 8464</p>
            </div>
          </div>
        </motion.div>

        {/* Right */}
        <motion.form
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-8 space-y-5"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Your full name"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#02025f]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#02025f]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message
            </label>

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={4}
              placeholder="Write your message here..."
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#02025f]"
            />
          </div>

          {status.message && (
            <div
              className={`text-sm font-medium ${
                status.type === "success"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {status.message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#02025f] text-white font-semibold py-3 rounded-xl hover:bg-[#030389] transition disabled:opacity-70"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}