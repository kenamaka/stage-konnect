"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AuthError } from "@supabase/supabase-js";
import { timeStamp } from "console";

const posts = [
  {
    title: "Empowering Local Entrepreneurs in Abuja",
    about:"Our recent workshop trained over 150 young entrepreneurs with practical business and digital skills.",
    desc: "Our recent workshop trained over 150 young entrepreneurs with practical business and digital skills.",
    img: "/images/e1.jpeg",
    date: "Feb 12, 2026",
    category: "Event",
    author: "daniel-adewale",
    timeStamp: "2026-02-12T10:00:00Z",
    location: "Abuja, Nigeria",

  },
  {
    title: "Back-to-School Outreach نجاح",
    desc: "We distributed school supplies and scholarships to underserved children across rural communities.",
    img: "/images/e2.jpeg",
    date: "Jan 28, 2026",
    category: "Blog",
    location: "Kaduna, Nigeria",
  },
  {
    title: "Women Rise Bootcamp 2026",
    desc: "A 3-day intensive leadership and business training program empowering women-led startups.",
    img: "/images/e3.jpeg",
    date: "Mar 5, 2026",
    category: "Event",
    location: "Lagos, Nigeria",
  },
  {
    title: "Clean Water Initiative Launch",
    desc: "Installation of solar-powered boreholes improving access to clean water in remote villages.",
    img: "/images/e4.jpeg",
    date: "Dec 18, 2025",
    category: "Project",
    location: "Kano, Nigeria",
  },
];

export default function Events() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -400 : 400,
        behavior: "smooth",
      });
    }
  };

  if (!hasMounted) return null;

  return (
    <section id="blog-events" className="relative p-6 bg-[#f8fafc] ">
      {/* Header */}
      <div className="w-full px-6 md:px-18">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-left mt-18"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#02025f] mb-4">
            Latest Stories & Events
          </h2>
          <p className="text-gray-700 mt-5 max-w-2xl">
            Stay updated with our recent activities, impact stories, and
            upcoming events across communities.
          </p>
        </motion.div>
      </div>

      {/* Slider */}
      <div className="w-full py-16 pl-3 sm:pl-12 lg:pl-24 pr-0">
        <div className="relative">
          <div
            ref={scrollRef}
            // custom-scroll-container
            className="flex gap-2 md:gap-4 cursor-pointer custom-scroll-container overflow-x-auto scroll-smooth scrollbar-hide px-1"
            // className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide px-1"
          >
            {posts.map((post, i) => (
              <div
                key={i}
                className="min-w-[90%] sm:min-w-[60%] md:min-w-[33%] lg:min-w-[30%] bg-white rounded-2xl overflow-hidden shadow-md group"
              >
                {/* Image */}
                <div className="relative h-[250px] overflow-hidden">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />

                  {/* Category badge */}
                  <span className="absolute top-4 left-4 bg-[#fea100] text-[#0a2067] text-xs font-bold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col gap-3">
                  <p className="text-sm text-gray-500">
                    {post.date} • {post.location}
                  </p>

                  <h3 className="text-xl font-bold text-[#02025f]">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 text-sm">{post.desc}</p>

                  <button className="mt-3 text-[#fea100] font-semibold hover:underline w-max">
                    {post.category === "Event" ? "View Event →" : "Read More →"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="absolute -bottom-10 right-6 flex gap-4 z-10">
            <button
              onClick={() => scroll("left")}
              className="bg-[#fea100] p-4 rounded-full shadow hover:scale-105 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={() => scroll("right")}
              className="bg-[#fea100] p-4 rounded-full shadow hover:scale-105 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
