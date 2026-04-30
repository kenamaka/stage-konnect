"use client";

import { useState,useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/client";
import PopupModal from "@/src/components/PopupModal";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();
  const supabase = createClient();

  // check session

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();

      if (data.session) {
        router.push("/dashboard");
      }
    };

    checkSession();
  }, []);
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { data: admin } = await supabase
      .from("admins")
      .select("email")
      .eq("email", email)
      .single();

    if (!admin) {
      setError("Access denied: not an admin");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
    });

    if (error) setError(error.message);
    else setShowModal(true);

    setLoading(false);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: "email",
    });

    if (error) {
      setError("Invalid or expired code");
      setLoading(false);
      return;
    }

  //   setShowModal(false);
  //   router.push("/dashboard");
  // };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 via-white to-gray-200 px-4">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white border border-gray-200 rounded-3xl p-8 shadow-2xl"
      >
        {/* LOGO + HEADER */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 relative">
              <Image
                src="/images/icon.png"
                alt="Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          <h1 className="text-2xl font-semibold text-gray-900">Admin Access</h1>

          <p className="text-gray-500 text-sm mt-2">
            Sign in with your admin email to continue
          </p>
        </div>

        {error && (
          <div className="mb-4 text-sm text-center text-red-500 bg-red-50 border border-red-100 rounded-lg py-2 px-3">
            {error}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSendOtp} className="space-y-5">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Admin email address"
            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-300 text-gray-900 placeholder-gray-400
                       focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition text-white font-medium shadow-md"
          >
            {loading ? "Sending OTP..." : "Continue"}
          </button>
        </form>
      </motion.div>

      {/* OTP MODAL */}
      <PopupModal isVisible={showModal} onClose={() => setShowModal(false)}>
        <div className="text-center mb-5">
          <h2 className="text-xl font-semibold text-gray-900">
            Verify your login
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Enter the 6-digit code sent to your email
          </p>
        </div>

        <form onSubmit={handleVerifyOtp} className="space-y-4">
          <input
            type="text"
            required
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="••••••"
            maxLength={6}
            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-300 text-gray-900 text-center tracking-widest
                       focus:outline-none focus:ring-2 focus:ring-green-500 transition"
          />

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer py-3 rounded-xl bg-green-600 hover:bg-green-700 transition text-white font-medium shadow-md"
          >
            {loading ? "Verifying..." : "Verify & Continue"}
          </button>
        </form>
      </PopupModal>
    </div>
  );
}
