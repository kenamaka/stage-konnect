import React from 'react'
import Nav from "@/src/components/home/Nav";
import Events from "@/src/components/home/Events";
import Footer from "@/src/components/home/Footer";
import { supabase } from "@/lib/supabase";



export default async function Event() {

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

console.log(posts)

  return (
      <>
          <Nav />
          <Events  posts={posts} />
            <Footer />
      </>
)
}
