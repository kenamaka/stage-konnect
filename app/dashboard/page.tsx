"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DashboardHome() {
  const [membersCount, setMembersCount] = useState(0);
  const [blogsCount, setBlogsCount] = useState(0);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const { count: mCount } = await supabase
      .from("members")
      .select("*", { count: "exact", head: true });

    const { count: bCount } = await supabase
      .from("blogs")
      .select("*", { count: "exact", head: true });

    setMembersCount(mCount || 0);
    setBlogsCount(bCount || 0);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-[#02025f]">Dashboard</h1>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-[#02025f]">Total Members</h2>
          <p className="text-3xl font-bold text-gray-800">{membersCount}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-[#02025f]">Total Activities</h2>
          <p className="text-3xl font-bold text-gray-800">{blogsCount}</p>
        </div>
      </div>
    </div>
  );
}
