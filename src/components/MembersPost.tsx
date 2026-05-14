
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function MemberPosts({
  blogs,
  user,
}: {
  blogs: any[];
  user: any;
}) {
  if (!blogs.length) {
    return <div className="bg-white mt-10"></div>;
  }
console.log("Blogs for user:", user.name, blogs);
  return (
    <div className="max-w-[700px] mx-auto bg-white px-4 md:px-0 mt-10 pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-white/80 backdrop-blur-md py-4 mb-6 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
        <p className="text-sm text-gray-500">Latest posts from {user.name}</p>
      </div>

      {/* Feed */}
      <div className="space-y-8">
        {blogs.map((blog: any) => (
          <motion.div
            key={blog.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
          >
            {/* User Header */}
            <div className="flex items-center gap-3 p-4">
              <img
                src={user.profile_img}
                className="w-10 h-10 rounded-full object-cover border"
              />

              <div>
                <p className="text-sm font-semibold text-gray-900">
                  {user.name}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(blog.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Title */}
            <div className="px-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {blog.title}
              </h3>

              <p className="text-sm text-gray-600 mb-3 leading-relaxed">
                {blog.about}
              </p>
            </div>

            {/* IMAGE (BOLD FEATURED STYLE) */}
            <div className="relative w-full h-[260px] md:h-[320px]">
              <Image
                // src={blog.about_img}
                src={blog.event_pics?.[0] || "/fallback.jpg"}
                alt={blog.title}
                fill
                // className="object-cover"
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"

              />
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center px-4 py-3 text-xs text-gray-500">
              <span className="px-2 py-1 bg-gray-100 rounded-full">
                {blog.category}
              </span>
              <span>{blog.category == "Event" ? blog.location : ""}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
