"use client";

export const dynamic = "force-dynamic";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const [blogs, setBlogs] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);

  useEffect(() => {
    if (!query) return;

    fetchResults();
  }, [query]);

  const fetchResults = async () => {
    // 🔍 BLOGS
    const { data: blogData } = await supabase
      .from("blogs")
      .select("*")
      .or(
        `title.ilike.%${query}%,category.ilike.%${query}%,author.ilike.%${query}%,location.ilike.%${query}%`,
      )
      .limit(10);

    // 🔍 MEMBERS
    const { data: memberData } = await supabase
      .from("members")
      .select("*")
      .or(`name.ilike.%${query}%,role.ilike.%${query}%`)
      .limit(10);

    setBlogs(blogData || []);
    setMembers(memberData || []);
  };

  if (!query) {
    return <p className="text-gray-500">Start typing to search...</p>;
  }

  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">
        Search results for "{query}"
      </h1>

      {/* 🧑 MEMBERS */}
      {members.length > 0 && (
        <div className="mb-6">
          <h2 className="font-bold mb-2 text-[#02025f]">Members</h2>

          {/* DESKTOP */}
          <div className="hidden md:block bg-white rounded shadow">
            <table className="w-full text-sm">
              <tbody>
                {members.map((m) => (
                  <tr key={m.id} className="border-b text-gray-700">
                    <td className="p-3">{m.name}</td>
                    <td className="p-3">{m.role}</td>
                    <td className="p-3 text-right">
                      <Link
                        href={`/dashboard/members/edit/${m.id}`}
                        className="text-blue-500"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE */}
          <div className="md:hidden space-y-3">
            {members.map((m) => (
              <div key={m.id} className="bg-white p-3 rounded shadow">
                <p className="font-medium text-gray-800">{m.name}</p>
                <p className="text-sm text-gray-600">{m.role}</p>
                <Link
                  href={`/dashboard/members/edit/${m.id}`}
                  className="text-blue-500 text-sm mt-2 inline-block"
                >
                  Edit
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 📝 BLOGS */}
      {blogs.length > 0 && (
        <div>
          <h2 className="font-bold mb-2 text-[#02025f]">Posts</h2>

          <div className="hidden md:block bg-white rounded shadow">
            <table className="w-full text-sm">
              <tbody>
                {blogs.map((b) => (
                  <tr key={b.id} className="border-b">
                    <td className="p-3 text-gray-700">{b.title}</td>
                    <td className="p-3 text-gray-700">{b.category}</td>
                    <td className="p-3  text-right">
                      <Link
                        href={`/dashboard/blogs/edit/${b.id}`}
                        className="text-blue-500 hover:underline"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-3">
            {blogs.map((b) => (
              <div key={b.id} className="bg-white p-3 rounded shadow">
                <p className="font-medium text-gray-800">{b.title}</p>
                <p className="text-sm text-gray-700">{b.category}</p>
                <Link
                  href={`/dashboard/blogs/edit/${b.id}`}
                  className="text-blue-500 text-sm mt-2 inline-block"
                >
                  Edit
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ❌ EMPTY STATE */}
      {blogs.length === 0 && members.length === 0 && (
        <p className="text-gray-800 mt-4">No results found.</p>
      )}
    </div>
  );
}
