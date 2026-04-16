// "use client";

// import { useRef } from "react";
// import { motion } from "framer-motion";
// import Link from "next/link";

// interface Member {
//   id: string;
//   name: string;
//   title: string;
//   bio: string;
//   profile_img: string;
// }

// interface CommunityProps {
//   members: Member[];
// }

// export default function Community({ members }: CommunityProps) {
//   const scrollRef = useRef<HTMLDivElement>(null);

//   const scroll = (direction: "left" | "right") => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({
//         left: direction === "left" ? -400 : 400,
//         behavior: "smooth",
//       });
//     }
//   };

//   if (!members || members.length === 0) {
//     return (
//       <div className="p-6 flex justify-center items-center text-gray-500">
//         No members found.
//       </div>
//     );
//   }

//   return (
//     <section id="recent" className="relative p-6 bg-white min-h-screen">
//       <div className="w-full px-6 md:px-18">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true }}
//           className="text-left mt-18"
//         >
//           <h2 className="text-4xl md:text-5xl font-bold text-[#02025f] mb-4">
//             Our People
//           </h2>
//           <p className="text-gray-700 mt-5 max-w-2xl">
//             We’re individuals with our own voices, ideas, and crafts—connected
//             by friendship and shared experiences. Take a moment to meet the
//             people behind the community.
//           </p>
//         </motion.div>
//       </div>

//       <div className="w-full py-16 pl-3 sm:pl-12 lg:pl-24 pr-0 relative">
//         <div
//           ref={scrollRef}
//           className="flex gap-2 md:gap-4 overflow-x-auto scroll-smooth scrollbar-hide px-1"
//         >
//           {members.map((member) => (
//             <div
//               key={member.id}
//               className="min-w-[90%] sm:min-w-[65%] md:min-w-[33%] lg:min-w-[35%] h-[600px] relative rounded-2xl overflow-hidden shadow-md group transition-transform duration-500"
//             >
//               <img
//                 src={member.profile_img}
//                 alt={member.name}
//                 className="w-full h-full object-cover absolute inset-0 transition-transform duration-500 group-hover:scale-110"
//               />
//               <div className="absolute inset-0 bg-black/60 p-6 flex flex-col justify-start gap-3">
//                 <h3 className="text-white text-3xl font-extrabold mb-2 mt-4">
//                   {member.name}
//                 </h3>
//                 <p className="text-md text-[#c4c4c4] font-extrabold mb-4">
//                   {member.title}
//                 </p>
//                 <p className="text-md text-[#c4c4c4] font-medium mb-4">
//                   {member.bio}
//                 </p>
//                 <Link href={`/members/${member.id}`}>
//                   <button className="bg-[#fea100] text-[#0a2067] px-4 py-2 rounded font-semibold w-max mt-2">
//                     View Profile
//                   </button>
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Scroll Buttons */}
//         <div className="absolute -bottom-10 right-6 flex gap-4 z-10">
//           <button
//             onClick={() => scroll("left")}
//             className="bg-[#fea100] p-4 rounded-full shadow hover:scale-105 transition"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-6 w-6 text-white"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M15 19l-7-7 7-7"
//               />
//             </svg>
//           </button>
//           <button
//             onClick={() => scroll("right")}
//             className="bg-[#fea100] p-4 rounded-full shadow hover:scale-105 transition"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-6 w-6 text-white"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M9 5l7 7-7 7"
//               />
//             </svg>
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }


'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Members() {
  const [posts, setPosts] = useState<any[]>([])

  useEffect(() => {
    fetchPosts()
  }, [])

  async function fetchPosts() {
    const { data, error } = await supabase
      .from('members')
      .select('*')

    if (error) console.log(error)
    else setPosts(data)
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Posts</h1>

      {posts.map((post) => (
        <div key={post.id} className="border p-3 mb-2">
          <h2 className="font-semibold">{post.name}</h2>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  )
}