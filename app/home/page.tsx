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

  let members = [];

  let posts = [];

  // for the community founder
  let user = [];

  try {
    const { data, error } = await supabase
      .from("members")
      .select("*")
      .eq("role", "founder") // 👈 filter here
      .order("created_at", { ascending: false });

    if (error) throw error;
    if (data) user = data;
  } catch (err) {
    console.error("Error fetching posts:", err);
  }

  console.log("FOUNDER DATA:", user);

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
      <Visionier user={user} />
      <Community members={members} />
      <Events posts={posts} />
      <Contact />
      <Footer />
    </div>
  );
}
