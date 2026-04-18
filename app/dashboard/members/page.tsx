"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function MembersPage() {
  const [members, setMembers] = useState<any[]>([]);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    const { data } = await supabase.from("members").select("*");
    setMembers(data || []);
  };

  const deleteMember = async (id: string) => {
    const confirm = window.confirm("Delete this member?");
    if (!confirm) return;

    await supabase.from("members").delete().eq("id", id);
    fetchMembers();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-[#02025f]">Members</h1>

      <div className="overflow-x-auto bg-white rounded shadow text-gray-700">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {members.map((m) => (
              <tr key={m.id} className="border-t">
                <td className="p-3">{m.name}</td>
                <td className="p-3">{m.title}</td>

                {/* 🏷 Role badge */}
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      m.role === "admin" ? "bg-black text-white" : "bg-gray-200"
                    }`}
                  >
                    {m.role}
                  </span>
                </td>

                {/* ⚙️ Actions */}
                <td className="p-3 text-right space-x-2">
                  <Link
                    href={`/dashboard/members/edit/${m.id}`}
                    className="text-blue-500"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteMember(m.id)}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}
