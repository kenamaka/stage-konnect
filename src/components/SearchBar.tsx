"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (value: string) => {
    setQuery(value);

    if (!value.trim()) {
      router.push("/dashboard"); // 🧹 clear → go home
      return;
    }

    router.push(`/dashboard/search?q=${value}`);
  };

  return (
    <input
      type="text"
      placeholder="Search members or posts..."
      value={query}
      onChange={(e) => handleSearch(e.target.value)}
      className="w-full px-4 py-2 text-gray-700 border rounded-lg -z-10 focus:outline-none focus:ring-2 focus:ring-[#02025f]"
    />
  );
}
