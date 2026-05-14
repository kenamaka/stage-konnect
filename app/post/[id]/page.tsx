import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import Nav from '@/src/components/home/Nav';
import Footer from '@/src/components/home/Footer';

type Blog = {
  id: string;
  title: string;
  description: string;
  about: string;
  event_pics: string[];
  image_url: string;
  category: string;
  author: string;
  location: string;
  created_at: string;
  date: string;
};

export default async function BlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
  }) {
  const { id } = await params;
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) return notFound();

  const post: Blog = data;

  const images =
    post.event_pics?.length > 0
      ? post.event_pics
      : post.image_url
      ? [post.image_url]
      : [];

  return (
    <>
      <Nav/>
    <section className="bg-white min-h-screen py-16 px-6 md:px-20">
      <div className="max-w-4xl mx-auto">
        {/* Category */}
        <span className="bg-[#fea100] text-[#0a2067] text-xs font-semibold px-3 py-1 rounded-full">
          {post.category}
        </span>

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold text-[#02025f] mt-6 leading-tight">
          {post.title}
        </h1>

        {/* Meta */}
        <p className="text-gray-500 mt-4 text-sm">
          {new Date(post.date || post.created_at).toLocaleDateString()} •{" "}
          {post.location} • By {post.author}
        </p>

        {/* Main Image */}
        {images[0] && (
          <div className="mt-8">
            <img
              src={images[0]}
              alt={post.title}
              className="w-full h-[400px] object-cover rounded-xl"
            />
          </div>
        )}

        {/* About */}
        {post.about && (
          <p className="mt-8 text-lg text-gray-700 leading-relaxed">
            {post.about}
          </p>
        )}

        {/* Description */}
        <div className="mt-6 text-gray-700 leading-relaxed whitespace-pre-line">
          {post.description}
        </div>

        {/* Gallery */}
        {images.length > 1 && (
          <div className="mt-12 grid sm:grid-cols-2 gap-4">
            {images.slice(1).map((img, i) => (
              <img
                key={i}
                src={img}
                className="w-full h-[250px] object-cover rounded-lg"
              />
            ))}
          </div>
        )}
      </div>
      </section>
      <Footer />
      </>
  );
}