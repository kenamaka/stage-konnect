"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import DeleteModal from "@/src/components/DeletePopup";

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
    const [showModal, setShowModal] = useState(false);
    

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    const { data } = await supabase
      .from("blogs")
      .select("*")
      .order("created_at", { ascending: false });

    setBlogs(data || []);
  };
 const confirmDelete = async () => {
   if (!selectedId) return;

   await supabase.from("blogs").delete().eq("id", selectedId);

   setShowModal(false);
   setSelectedId(null);
   fetchBlogs();
 };
  
return (
  <div>
    <h1 className="text-2xl font-bold mb-4 text-[#02025f]">Posts</h1>

    {/* 🖥 DESKTOP TABLE */}
    <div className="hidden md:block overflow-x-auto bg-white rounded shadow text-gray-700">
      <table className="w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Title</th>
            <th className="p-3 text-left">Category</th>
            <th className="p-3 text-left">Author</th>
            <th className="p-3 text-left">Location</th>
            <th className="p-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {blogs.map((b) => (
            <tr key={b.id} className="border-t">
              <td className="p-3">{b.title}</td>
              <td className="p-3">{b.category}</td>
              <td className="p-3">{b.author}</td>
              <td className="p-3">{b.location}</td>

              <td className="p-3 text-right space-x-3">
                <Link
                  href={`/dashboard/edit/blogs/${b.id}`}
                  className="text-blue-500"
                >
                  Edit
                </Link>
                <button
                  onClick={() => {
                    setSelectedId(b.id);
                    setShowModal(true);
                  }}
                  className="text-red-500 cursor-pointer"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* 📱 MOBILE CARDS */}
    <div className="md:hidden space-y-4">
      {blogs.map((b) => (
        <div key={b.id} className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-semibold text-lg text-gray-800">{b.title}</h2>

          <div className="text-sm text-gray-600 mt-1 space-y-1">
            <p>
              <span className="font-medium">Category:</span> {b.category}
            </p>
            <p>
              <span className="font-medium">Author:</span> {b.author}
            </p>
            <p>
              <span className="font-medium">Location:</span> {b.location}
            </p>
          </div>

          <div className="flex gap-4 mt-3 text-sm">
            <Link
                  href={`/dashboard/edit/blogs/${b.id}`}
              
              className="text-blue-500"
            >
              Edit
            </Link>

            <button
              onClick={() => {
                setSelectedId(b.id);
                setShowModal(true);
              }}
              className="text-red-500 cursor-pointer"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
     <DeleteModal
              isOpen={showModal}
              onClose={() => setShowModal(false)}
              onConfirm={confirmDelete}
            />
  </div>
);
}


