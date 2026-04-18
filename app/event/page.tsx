import React from 'react'
import Nav from '@/src/components/Nav'
import Events from '@/src/components/Events'
import Footer from '@/src/components/Footer'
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
