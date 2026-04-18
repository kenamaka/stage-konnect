"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { usePathname } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const pathname = usePathname();

  useEffect(() => {
    const delay = setTimeout(() => {
      handleSearch(query);
    }, 300);

    return () => clearTimeout(delay);
  }, [query]);

  const handleSearch = async (value: string) => {
    if (!value) {
      setResults([]);
      return;
    }

    let table = "blogs";

    // 🔥 decide table based on current page
    if (pathname.includes("members")) {
      table = "members";
    }

    let request = supabase.from(table).select("*");

    if (table === "blogs") {
      request = request.or(
        `title.ilike.%${value}%,category.ilike.%${value}%,author.ilike.%${value}%`,
      );
    } else {
      request = request.or(`name.ilike.%${value}%,role.ilike.%${value}%`);
    }

    const { data } = await request.limit(10);
    setResults(data || []);
  };

  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#02025f]"
      />

      {/* RESULTS */}
      {results.length > 0 && (
        <div className="absolute top-12 left-0 right-0 bg-white shadow-lg rounded-lg z-50 max-h-96 overflow-y-auto">
          {results.map((item) => (
            <div
              key={item.id}
              className="p-3 border-b hover:bg-gray-100 text-sm"
            >
              {"title" in item ? item.title : item.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
