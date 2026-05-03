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
  // Fetch members from Supabase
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

  const posts = postsRes.data || [];
  const members = membersRes.data || [];
  const user = founderRes.data || [];
  return (
    <div className="overflow-x-hidden bg-white">
      <Nav />
      <Hero />
      <AboutSection />
      <Visionier user={user} />
      <Community members={members} />
      <Events posts={posts} />
      <Contact />
      <Footer />
    </div>
  );
}
