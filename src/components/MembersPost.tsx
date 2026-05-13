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
      return (
        <div>
          {/* <div className="max-w-[1100px] mx-auto px-4 md:px-12 mt-10 pb-24">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Recent Activity
            </h2>

            <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center text-gray-500">
              No posts yet.
            </div>
          </div> */}
        </div>
      );
  }

  return (
    <div className="max-w-[1100px] mx-auto px-4 md:px-12 mt-10 pb-24">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        {!blogs.length ? "" : "Recent Activity"}
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {blogs.map((blog: any) => (
          <motion.div
            key={blog.id}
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

                <p className="text-xs text-gray-500">
                  {new Date(blog.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Content */}
            <p className="text-sm text-gray-700 mb-3">{blog.about}</p>

            {/* Image */}
            <div className="relative h-[180px] rounded-lg overflow-hidden mb-3">
              <Image
                src={blog.image_url}
                alt={blog.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Footer */}
            <div className="flex justify-between text-xs text-gray-500">
              <span>{blog.category}</span>
              <span>{blog.location}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
