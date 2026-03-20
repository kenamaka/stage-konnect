"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#02025f]">
            About Our Community
          </h2>

          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
            "Your life is not a rehearsal. It is a stage — and you were born to
            lead on it."
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="/images/ab4.jpg"
              alt="Mens Fellowship"
              className="rounded-2xl shadow-xl"
            />

            {/* floating stat */}
            <div className="absolute -bottom-6 -right-6 bg-white shadow-lg rounded-xl px-6 py-4">
              <p className="text-sm text-gray-500">Members</p>
              <p className="text-xl font-semibold text-[#02025f]">
                150+ Fellows
              </p>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-[#02025f] mb-6">
              StageKonnect Fellowship · Every Voice. Every Stage. One Movement.
            </h3>

            <p className="text-gray-600 mb-6 leading-relaxed">
              Your stage is your sphere of influence — your relationships, your
              skills, your platforms. Every interaction is a performance that
              shapes perception, builds legacy, and creates momentum.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Identify your current stage, voice, and unique value proposition.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Deepen your skills, widen your network, and activate your
              strengths.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Lead within the fellowship — mentor others, open platforms,
              multiply impact.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Carry the movement beyond the fellowship into your industry and
              community
            </p>
          </motion.div>
        </div>

        {/* Mission Vision Values */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {[
            {
              title: "Visionary Individuals",
              text: "We are people who see beyond the present — who recognize that influence is built, not inherited.",
            },
            {
              title: "Intentional Collaborators",
              text: "TWe replace competition with strategic alignment, connecting strengths across the ecosystem."            },
            {
              title: "Voice Owners",
              text: "We own our voice with confidence — and we amplify each other's message as our own mission.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition"
            >
              <h4 className="text-xl font-semibold text-[#02025f] mb-4">
                {item.title}
              </h4>

              <p className="text-gray-600 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
