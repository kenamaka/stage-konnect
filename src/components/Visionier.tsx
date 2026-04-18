"use client";

import { motion } from "framer-motion";
import { Link } from "react-scroll";

export default function Visionier() {
  return (
    <section id="about" className="py-24 bg-[#f8fafc]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* text */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-[#02025f] mb-6">
              A rising tide lifts all ships — only if the ships are connected.
            </h2>

            <p className="text-gray-600 leading-relaxed mb-6">
              Our fellowship is a community of men committed to growing
              spiritually, strengthening brotherhood, and making a positive
              impact in our families and society. Through prayer, mentorship,
              and service, we support one another in becoming better leaders and
              stronger men of faith.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              Together we build lasting friendships, deepen our faith, and work
              collectively to uplift our community.
            </p>

            {/* CTA Button */}
            <Link to="about-page" smooth duration={500}>
              <button className="px-7 cursor-pointer py-3 bg-[#02025f] text-white font-medium rounded-lg hover:bg-[#f66700] transition-all duration-300 shadow-md">
                Find Out More
              </button>
            </Link>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="/images/ab3.jpg"
              alt="Men's Fellowship"
              className="rounded-2xl shadow-xl"
            />

            {/* floating highlight */}
            <div className="absolute -bottom-6 -right-6 bg-white shadow-lg rounded-xl px-6 py-4">
              <p className="text-sm text-gray-500">Mentorship Circles</p>
              <p className="text-lg font-semibold text-[#02025f]">
                Shared Visibility
              </p>
            </div>
          </motion.div>

          {/* Text */}
        </div>
      </div>
    </section>
  );
}
