"use client";

import { motion } from "framer-motion";
import {
  RiTeamLine,
  RiMicLine,
  RiSparklingLine,
  RiArrowRightLine,
  RiShieldCheckLine,
  RiShareForwardLine,
  RiBookOpenLine,
  RiTrophyLine,
} from "react-icons/ri";

const whoWeAre = [
  {
    icon: RiSparklingLine,
    title: "Visionary Individuals",
    text: "We are people who see beyond the present, who recognize that influence is built, not inherited.",
  },
  {
    icon: RiTeamLine,
    title: "Intentional Collaborators",
    text: "We replace competition with strategic alignment, connecting strengths across the ecosystem.",
  },
  {
    icon: RiMicLine,
    title: "Voice Owners",
    text: "We own our individual voices with confidence and amplify each other's message as our collective mission.",
  },
];

const whatWeGive = [
  {
    icon: RiShareForwardLine,
    title: "Strategic Connections",
    text: "Your strengths are recognized and connected to the right opportunities.",
  },
  {
    icon: RiTeamLine,
    title: "Access & Exposure",
    text: "Access to real people, platforms, rooms, and tables you would not reach alone.",
  },
  {
    icon: RiShieldCheckLine,
    title: "Accountability & Partnership",
    text: "You'll always have someone in your corner who demands your best.",
  },
  {
    icon: RiBookOpenLine,
    title: "Knowledge Without Gatekeeping",
    text: "What members know, the fellowship shares. Information is a shared asset here.",
  },
  {
    icon: RiTrophyLine,
    title: "Legacy Infrastructure",
    text: "A structure that outlasts seasons, trends, and individual journeys.",
  },
];

export default function AboutPage() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 bg-gradient-to-b from-white via-[#f7f8ff] to-[#eef1ff]"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/30 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-200/30 blur-3xl rounded-full" />

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-12">
        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[0.3em] text-sm text-[#02025f]/70 font-semibold mb-4">
            StageKonnect Fellowship
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold text-[#02025f] leading-tight max-w-5xl mx-auto">
            Your life is not a rehearsal.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#02025f] to-blue-500">
              It is a stage — and you were born to lead on it.
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-8 text-lg md:text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto"
          >
            Your stage is your sphere of influence, your relationships, your
            skills and your platforms. Every interaction is a performance that
            shapes perception and builds legacy.
          </motion.p>
        </motion.div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* IMAGE SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
              <img
                src="/images/ab4.jpg"
                alt="StageKonnect Fellowship"
                className="w-full h-[550px] object-cover hover:scale-105 transition duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#02025f]/70 via-transparent to-transparent" />

              {/* Floating Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md rounded-2xl px-6 py-5 shadow-xl"
              >
                <p className="text-sm text-gray-500">Growing Fellowship</p>

                <h3 className="text-2xl font-bold text-[#02025f]">
                  150+ Fellows
                </h3>
              </motion.div>
            </div>
          </motion.div>

          {/* WHO WE ARE */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="mb-10">
              <p className="text-sm font-semibold tracking-widest text-blue-600 uppercase mb-3">
                Who We Are
              </p>

              <h2 className="text-4xl font-bold text-[#02025f] leading-tight mb-6">
                A fellowship built on influence, collaboration and legacy.
              </h2>
            </div>

            <div className="space-y-5">
              {whoWeAre.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02 }}
                    className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex gap-4">
                      <div className="w-14 h-14 rounded-xl bg-[#02025f]/10 flex items-center justify-center group-hover:bg-[#02025f] transition">
                        <Icon
                          size={28}
                          className="text-[#02025f] group-hover:text-white transition"
                        />
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold text-[#02025f] mb-2">
                          {item.title}
                        </h3>

                        <p className="text-gray-600 leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* WHAT WE GIVE */}
        <div className="mt-28">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-sm font-semibold tracking-widest text-blue-600 uppercase mb-3">
              What We Give
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-[#02025f]">
              More than a network.
              <span className="block text-blue-500">
                A structure for growth.
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {whatWeGive.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.12 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className="relative overflow-hidden bg-white rounded-3xl border border-gray-100 p-8 shadow-sm hover:shadow-2xl transition-all duration-300"
                >
                  <div className="absolute top-0 right-0 w-28 h-28 bg-blue-50 rounded-full blur-2xl" />

                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl bg-[#02025f] flex items-center justify-center mb-6">
                      <Icon size={28} className="text-white" />
                    </div>

                    <h3 className="text-2xl font-semibold text-[#02025f] mb-4">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-28"
        >
          <div className="relative overflow-hidden rounded-[2rem] bg-[#02025f] px-8 md:px-16 py-16 text-center shadow-2xl">
            {/* Glow */}
            <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Become part of a fellowship that sharpens your voice and
                expands your influence.
              </h2>

              <p className="mt-6 text-lg text-blue-100 leading-relaxed">
                Join a community where collaboration beats competition and
                legacy matters more than trends.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center">
                <a
                 href="https://forms.gle/uNjYxoAoeA1A1Q4E8"
  target="_blank"
  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 bg-white text-[#02025f] font-semibold px-8 py-4 rounded-full hover:bg-blue-50 transition duration-300"
                >
                  Become a Member

                  <RiArrowRightLine
                    size={18}
                    className="group-hover:translate-x-1 transition"
                  />
                </a>

                <a
                  href="/contact"
                  className="inline-flex items-center justify-center border border-white/30 text-white px-8 py-4 rounded-full hover:bg-white/10 transition duration-300"
                >
                  Contact Us
                </a>
              </div>

              <div className="mt-10 text-blue-100 text-sm space-y-1">
                <p>stagekonnecct@gmail.com</p>
                <p>+234 810 801 8464</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}