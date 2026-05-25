"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-28">
      {/* Background blur shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-300 opacity-20 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            StageKonnect
            <span className="text-[#02025f]"> Fellowship</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-xl">
            A Movement of Intentional Voices. Strategic Connections. Collective
            Impact.
          </p>

          <div className="mt-8 flex gap-4">
            {/* <button className="px-6 py-3 rounded-xl cursor-pointer bg-[#02025f] text-white font-medium hover:bg-indigo-700 transition">
              Join Fellowship
            </button> */}
            <a
  href="https://forms.gle/uNjYxoAoeA1A1Q4E8"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block px-6 py-3 rounded-xl cursor-pointer bg-[#02025f] text-white font-medium hover:bg-indigo-700 transition"
>
  Join Fellowship
</a>

           </div>
        </motion.div>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center"
        >
          <img
            src="/images/hero1.jpeg"
            alt="Friends Fellowship"
            className="rounded-2xl shadow-2xl"
          />

          {/* Floating Card 1 */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -top-6 -left-6 bg-white shadow-xl rounded-xl px-4 py-3"
          >
            <p className="text-xs text-gray-500">Visionary </p>
            <p className="font-semibold text-gray-800">Individuals</p>
          </motion.div>

          {/* Floating Card 2 */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
            className="absolute top-10 -right-8 bg-white shadow-xl rounded-xl px-4 py-3"
          >
            <p className="text-xs text-gray-500">Intentional</p>
            <p className="font-semibold text-gray-800">Collaborators</p>
          </motion.div>

          {/* Floating Card 3 */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4.5 }}
            className="absolute -bottom-8 left-10 bg-white shadow-xl rounded-xl px-4 py-3"
          >
            <p className="text-xs text-gray-500">Voice</p>
            <p className="font-semibold text-gray-800">Owners</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}