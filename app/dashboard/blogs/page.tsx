"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<any[]>([]);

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

  const deleteBlog = async (id: string) => {
    const confirm = window.confirm("Delete this activity?");
    if (!confirm) return;

    await supabase.from("blogs").delete().eq("id", id);
    fetchBlogs();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Activities</h1>

      <div className="overflow-x-auto bg-white rounded shadow">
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

                <td className="p-3 text-right space-x-2">
                  <Link
                    href={`/dashboard/blogs/edit/${b.id}`}
                    className="text-blue-500"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteBlog(b.id)}
                    className="text-red-500"
                  >
                    Delete
                  </button>

                  <Link href={`/activity/${b.id}`} className="text-green-600">
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
