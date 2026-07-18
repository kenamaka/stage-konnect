"use client";

import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import {supabase} from "@/lib/supabase";
import Link from "next/link"; 

interface User {
  id: string;
  name: string;
  bio: string;
  title: string;
  profile_img: string;
  impact: string;
  activities: string;
}

interface UserProps {
  user: User[];
}

export default function Visionier({user}: UserProps) {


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
              Meet Our Visionary Founder
            </h2>

            <p className="text-gray-600 leading-relaxed mb-6">
              {user[0] ? user[0].bio : "Our founder, John Doe, is a passionate leader with a vision"}
            </p>

            

            {/* CTA Button */}
               <Link href={`/members/${user[0]?.id}`}>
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
              src={user[0] ? user[0].profile_img : "https://via.placeholder.com/400x400?text=Founder+Image"}
              alt="Men's Fellowship"
              className="rounded-2xl shadow-xl"
            />
              <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 5 }}
                        className="absolute top-10 -right-8 bg-white shadow-xl rounded-xl px-4 py-3"
                      >
              <p className="text-sm text-gray-500">{user[0] ? user[0].name : "Founder"}</p>
              <p className="font-semibold text-[#02025f]">{user[0] ? user[0].title: "Founder"}</p>
                      </motion.div>
            
                      {/* Floating Card 3 */}
                      {/* <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 4.5 }}
                        className="absolute -bottom-8 left-10 bg-white shadow-xl rounded-xl px-4 py-3"
                      >
                        <p className="text-sm text-gray-500">Achievement</p>
                        <p className="font-semibold text-[#02025f]">{user[0] ? user[0].activities + "+": "Founder"}</p>
                      </motion.div> */}

            {/* floating highlight */}
            {/* <div className="absolute -bottom-6 -right-6 bg-white shadow-lg rounded-xl px-6 py-4">
              <p className="text-sm text-gray-500">Impact</p>
              <p className="text-lg font-semibold text-[#02025f]">
                {`${user[0] ? user[0].impact + "+": "Founder Achievements"}`}
              </p>
            </div> */}
          </motion.div>

          {/* Text */}
        </div>
      </div>
    </section>
  );
}
