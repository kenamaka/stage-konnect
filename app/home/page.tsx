export const dynamic = "force-dynamic";

import Nav from "@/src/components/home/Nav";
import Hero from "@/src/components/home/Hero";
import AboutSection from "@/src/components/home/About";
import Community from "@/src/components/home/Community";
import Events from "@/src/components/home/Events";
import Contact from "@/src/components/home/Contact";
import Footer from "@/src/components/home/Footer";
import { supabase } from "@/lib/supabase";
import Visionier from "@/src/components/home/Visionier";

export default async function Home() {
  const [postsRes, membersRes, founderRes] = await Promise.all([
    supabase
      .from("blogs")
      .select("*")
      .order("created_at", { ascending: false }),

    supabase
      .from("members")
      .select("*")
      .order("created_at", { ascending: false }),

    supabase
      .from("members")
      .select("*")
      .eq("role", "founder")
      .order("created_at", { ascending: false }),
  ]);

  // ✅ TRANSFORM POSTS HERE
  const posts =
    postsRes.data?.map((item) => ({
      id: item.id,
      title: item.title,
      desc: item.description || "",
      about: item.about || "",

      // ✅ handle multiple images correctly
      images:
        item.event_pics?.length > 0
          ? item.event_pics
          : item.image_url
            ? [item.image_url]
            : [],

      // ✅ proper date handling
      date: item.date
        ? new Date(item.date).toLocaleDateString()
        : new Date(item.created_at).toLocaleDateString(),

      category: item.category || "General",
      author: item.author || "Admin",
      location: item.location || "Unknown",
      timeStamp: item.created_at,
    })) || [];

  const members = membersRes.data || [];
  const user = founderRes.data || [];

  return (
    <div className="overflow-x-hidden bg-white">t
      <Nav />
      <Hero />
      <AboutSection />
      <Visionier user={user} />
      <Community members={members} />

      {/* ✅ NOW CLEAN DATA */}
      <Events posts={posts} />

      <Contact />
      <Footer />
    </div>
  );
}