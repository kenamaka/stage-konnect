// "use client";

// import Image from "next/image";
// import { motion } from "framer-motion";

// export default function MemberPosts({
//   blogs,
//   user,
// }: {
//   blogs: any[];
//   user: any;
// }) {
//   if (!blogs.length) {
//       return (
//         <div>
//         </div>
//       );
//   }

//   return (
//     <div className="max-w-[1100px] mx-auto px-4 bg-white md:px-12 mt-10 pb-24">
//       <h2 className="text-lg font-semibold text-gray-900 mb-4">
//         {!blogs.length ? "" : "Recent Activity"}
//       </h2>

//       <div className="grid md:grid-cols-2 gap-6">
//         {blogs.map((blog: any) => (
//           <motion.div
//             key={blog.id}
//             whileHover={{ scale: 1.02 }}
//             transition={{ duration: 0.2 }}
//             className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md"
//           >
//             {/* Header */}
//             <div className="flex items-center gap-3 mb-3">
//               <img
//                 src={user.profile_img}
//                 className="w-10 h-10 rounded-full object-cover"
//               />

//               <div>
//                 <p className="text-sm font-semibold text-gray-900">
//                   {user.name}
//                 </p>

//                 <p className="text-xs text-gray-500">
//                   {new Date(blog.created_at).toLocaleDateString()}
//                 </p>
//               </div>
//             </div>

//             {/* Content */}
//             <p className="text-sm text-gray-700 mb-3">{blog.about}</p>

//             {/* Image */}
//             <div className="relative h-[180px] rounded-lg overflow-hidden mb-3">
//               <Image
//                 src={blog.image_url}
//                 alt={blog.title}
//                 fill
//                 className="object-cover"
//               />
//             </div>

//             {/* Footer */}
//             <div className="flex justify-between text-xs text-gray-500">
//               <span>{blog.category}</span>
//               <span>{blog.location}</span>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// }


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
    return <div className="text-center text-gray-400 mt-10">No posts yet.</div>;
  }

  return (
    <div className="max-w-[700px] mx-auto px-4 md:px-0 mt-10 pb-24">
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
                src={blog.image_url}
                alt={blog.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center px-4 py-3 text-xs text-gray-500">
              <span className="px-2 py-1 bg-gray-100 rounded-full">
                {blog.category}
              </span>
              <span>{blog.location}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
