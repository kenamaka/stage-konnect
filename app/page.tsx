import Nav from "@/src/components/Nav";
import Hero from "@/src/components/Hero";
import AboutSection from "@/src/components/About";
import Community from "@/src/components/Community";
import Events from "@/src/components/Events";
import Contact from "@/src/components/Contact";
import Footer from "@/src/components/Footer";
import { supabase } from "@/lib/supabase";
import Visionier from "@/src/components/Visionier";

export default async function Home() {
  // Fetch members from Supabase
  let members = [];

  let posts = [];

  try {
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    if (data) posts = data;
  } catch (err) {
    console.error("Error fetching posts:", err);
  }

  try {
    const { data, error } = await supabase
      .from("members")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    if (data) members = data;
  } catch (err) {
    console.error("Error fetching members:", err);
  }

  return (
    <div className="overflow-x-hidden bg-white">
      <Nav />
      <Hero />
      <AboutSection />
      <Visionier />
      <Community members={members} />
      <Events posts={posts} />
      <Contact />
      <Footer />
    </div>
  );
}
