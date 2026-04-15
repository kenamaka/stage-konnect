"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Members({ user }: any) {
  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* ================= COVER SECTION ================= */}
      <div className="relative w-full h-[220px] md:h-[360px] bg-gray-200">
        <img
          src={user.cover_img}
          alt={user.name}
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Profile Image */}
        <div className="absolute -bottom-16 left-2/9 md:left-12 transform -translate-x-1/2 md:translate-x-0">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white shadow-lg ring-2 ring-gray-100">
            <img
              src={user.profile_img}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* ================= USER INFO CARD ================= */}
      <div className="max-w-[1100px] mx-auto px-4 md:px-12 mt-20">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex flex-col md:flex-row md:justify-between gap-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                {user.name}
              </h1>
              <p className="text-gray-500 mt-1">{user.title}</p>
            </div>

            {/* Inline Connect */}
            <button className="bg-[#02025f] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#004182] transition">
              Connect
            </button>
          </div>

          <p className="text-gray-600 text-sm mt-4 max-w-2xl">{user.bio}</p>

          {/* Stats */}
          <div className="flex gap-6 mt-5 text-sm text-gray-500">
            <span>
              <strong className="text-gray-900">{user.activities}</strong> Posts
            </span>
            <span>
              <strong className="text-gray-900">{user.impact}</strong> Impacts
            </span>
          </div>
        </div>
      </div>

      {/* ================= ABOUT SECTION ================= */}
      <div className="max-w-[1100px] mx-auto px-4 md:px-12 mt-8">
        <div className="grid md:grid-cols-2 gap-6">
          {/* About Text */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-3">About</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {user.about}
            </p>
          </motion.div>

          {/* About Image */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="relative h-[250px] rounded-2xl overflow-hidden shadow-sm border border-gray-100"
          >
            <Image
              src={user.about_img}
              alt="About user"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>

      {/* ================= ACTIVITY SECTION ================= */}
      <div className="max-w-[1100px] mx-auto px-4 md:px-12 mt-10 pb-24">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Activity
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((item) => (
            <motion.div
              key={item}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={user.profile_img}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {user.name}
                  </p>
                  <p className="text-xs text-gray-500">2 days ago</p>
                </div>
              </div>

              {/* Content */}
              <p className="text-sm text-gray-700 mb-3">
                Building sustainable businesses in rural areas and helping local
                entrepreneurs scale effectively.
              </p>

              {/* Image */}
              <div className="relative h-[160px] rounded-lg overflow-hidden mb-3">
                <Image
                  src={`/images/blog${item}.jpg`}
                  alt="Activity"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Engagement */}
              <div className="flex justify-between text-xs text-gray-500">
                <span>👍 24</span>
                <span>💬 8 comments</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================= FLOATING BUTTON ================= */}
      <button className="fixed bottom-6 right-6 bg-[#f66700] text-white px-5 py-3 rounded-full shadow-lg hover:scale-105 transition">
        + Connect
      </button>
    </div>
  );
}
