"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from 'next/link';

type Posts = {
  id: string;
  title: string;
  desc: string;
  about: string;
  images: string[];
  date: string;
  category: string;
  author: string;
  timeStamp: string;
  location: string;
};

interface CommunityProps {
  posts: Posts[];
}

export default function Events({ posts }: CommunityProps) {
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
    <section id="blog-events" className="relative p-6 bg-[#f8fafc]">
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
            className="flex gap-2 md:gap-4 cursor-pointer custom-scroll-container overflow-x-auto scroll-smooth scrollbar-hide px-1"
          >
            {posts.map((post) => (
              <div
                key={post.id}
                className="min-w-[90%] sm:min-w-[60%] md:min-w-[33%] lg:min-w-[30%] bg-white rounded-2xl overflow-hidden shadow-md group"
              >
                {/* Image */}
                <div className="relative h-[250px] overflow-hidden">
                  <img
                    src={post.images?.[0] || "/fallback.jpg"}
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
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {post.desc}
                  </p>
                  import Link from "next/link";
                  <Link
                    href={`/post/${post.id}`}
                    className="text-[#fea100] text-sm font-semibold hover:underline"
                  >
                    {post.category === "Event" ? "View Event →" : "Read More →"}
                  </Link>{" "}
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="absolute -bottom-10 right-6 flex gap-4 z-10">
            <button
              onClick={() => scroll("left")}
              className="bg-[#fea100] p-4 rounded-full cursor-pointer shadow hover:scale-105 transition"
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
              className="bg-[#fea100] p-4 rounded-full  cursor-pointer  shadow hover:scale-105 transition"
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
