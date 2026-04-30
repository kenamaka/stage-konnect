"use client";

import { useState, useRef, useEffect } from "react";
import { createClient } from "@/lib/client";
import { useRouter } from "next/navigation";
import { FiUser, FiLogOut } from "react-icons/fi";

export default function UserMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const supabase = createClient();
  const router = useRouter();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/login");
  };

  return (
    <div className="relative" ref={menuRef}>
      {/* BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="w-9 h-9 rounded-full bg-gray-100 flex items-center cursor-pointer justify-center hover:bg-gray-200 transition"
      >
        <FiUser className="text-gray-600" size={18} />
      </button>

      {/* DROPDOWN */}
      {open && (
        <div className="absolute  right-0 mt-2 w-44 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center cursor-pointer gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
          >
            <FiLogOut size={16} />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
