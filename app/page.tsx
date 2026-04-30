"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/client";
import Image from "next/image";

export default function RootPage() {
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const run = async () => {
      // optional: smooth delay (prevents flicker)
      await new Promise((res) => setTimeout(res, 600));

      const { data } = await supabase.auth.getSession();

      if (data.session) {
        router.replace("/dashboard");
      } else {
        router.replace("/home");
      }
    };

    run();
  }, []);

  return (
    <div className="fixed inset-0 bg-[#02025f] flex items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        {/* LOGO */}
        <div className="w-20 h-20 relative">
          <Image
            src="/images/logo.png"
            alt="Logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* SPINNER */}
        <div className="w-10 pt-16 h-10 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
      </div>
    </div>
  );
}
