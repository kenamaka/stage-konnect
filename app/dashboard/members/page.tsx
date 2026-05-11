"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import DeleteModal from "@/src/components/DeletePopup";
export default function MembersPage() {
  const [members, setMembers] = useState<any[]>([]);
const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  
  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    const { data } = await supabase.from("members").select("*");
    setMembers(data || []);
  };

  const confirmDelete = async () => {
    if (!selectedId) return;

    try {
      const { error } = await supabase
        .from("members")
        .delete()
        .eq("id", selectedId);

      if (error) throw error;

      setMembers((prev) => prev.filter((m) => m.id !== selectedId));

      setShowModal(false);
      setSelectedId(null);
    } catch (err) {
      console.error(err);
      alert("Unable to delete member");
    }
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
                    href={`/dashboard/edit/members/${m.id}`}
                    className="text-blue-500"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => {
                      setSelectedId(m.id);
                      setShowModal(true);
                    }}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <DeleteModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onConfirm={confirmDelete}
        />
      </div>
    </div>
  );
}
