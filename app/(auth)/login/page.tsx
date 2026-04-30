"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/client";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();
  const supabase = createClient();

  // =========================
  // AUTO REDIRECT IF LOGGED IN
  // =========================
  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();

      if (data.session) {
        router.push("/dashboard");
      }
    };

    checkSession();
  }, []);

  // =========================
  // SEND MAGIC LINK
  // =========================
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const cleanEmail = email.trim().toLowerCase();

    // 1. Check admin table
    const { data: admin, error: adminError } = await supabase
      .from("admins")
      .select("email")
      .eq("email", cleanEmail)
      .single();

    if (adminError || !admin) {
      setError("Access denied: not an admin");
      setLoading(false);
      return;
    }

    // 2. Send magic link
    const { error } = await supabase.auth.signInWithOtp({
      email: cleanEmail,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (error) {
      setError(error.message);
    } else {
      setSent(true);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 via-white to-gray-200 px-4">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white border border-gray-200 rounded-3xl p-8 shadow-2xl"
      >
        {/* HEADER */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 relative">
              <Image
                src="/images/icon.png"
                alt="Logo"
                fill
                className="object-contain"
              />
            </div>
          </div>

          <h1 className="text-2xl font-semibold text-gray-900">Admin Access</h1>

          <p className="text-gray-500 text-sm mt-2">
            {sent
              ? "Check your email for the login link"
              : "Sign in with your admin email"}
          </p>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mb-4 text-sm text-center text-red-500 bg-red-50 border border-red-100 rounded-lg py-2 px-3">
            {error}
          </div>
        )}

        {/* SUCCESS STATE */}
        {sent ? (
          <div className="text-center text-sm text-gray-600 bg-green-50 border border-green-100 rounded-xl p-4">
            A login link has been sent to your email.
            <br />
            Click it to continue to dashboard.
          </div>
        ) : (
          /* LOGIN FORM */
          <form onSubmit={handleLogin} className="space-y-5">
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
              {loading ? "Sending link..." : "Send login link"}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
