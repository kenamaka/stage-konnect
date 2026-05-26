"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Members({ user }: any) {
  console.log("Rendering Members component for user:", user);
  return (
    <div className="w-full bg-gray-50 min-h-screen mb-10">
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
            {/* <button className="bg-[#02025f] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#004182] transition">
              Connect
            </button> */}
          </div>

          <p className="text-gray-600 text-sm mt-4 max-w-2xl">{user.bio}</p>

          {/* Stats */}
          {/* <div className="flex gap-6 mt-5 text-sm text-gray-500">
            <span>
              <strong className="text-gray-900">{user.activities}</strong> Posts
            </span>
            <span>
              <strong className="text-gray-900">{user.impact}</strong> Impacts
            </span>
          </div> */}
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
              {user.pgraph_one}
            </p>
            {user.pgraph_two ? (
              <p className="text-gray-600 text-sm leading-relaxed mt-4">
                {user.pgraph_two}
              </p>
            ) : (
            null
            )}

            {user.pgraph_three ? (
              <p className="text-gray-600 text-sm leading-relaxed mt-4">
                {user.pgraph_three}
              </p>
            ) : (
            null
            )}
          </motion.div>

          {/* About Image */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="relative h-[250px] rounded-2xl overflow-hidden shadow-sm border border-gray-100"
          >
            <img
              src={user.about_img || user.profile_img}
              alt="About user"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>

      {/* ================= FLOATING BUTTON ================= */}
      {/* <button className="fixed bottom-6 right-6 bg-[#f66700] text-white px-5 py-3 rounded-full shadow-lg hover:scale-105 transition">
        + Connect
      </button> */}
    </div>
  );
}
