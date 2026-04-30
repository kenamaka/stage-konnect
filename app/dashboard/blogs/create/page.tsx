"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

type Member = {
  id: string;
  name: string;
};

export default function CreatePost() {
  const router = useRouter();

  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    desc: "",
    about: "",
    category: "Event",
    author: "",
    location: "",
    date: "",
  });

  const [images, setImages] = useState<File[]>([]);
  const [preview, setPreview] = useState<string[]>([]);

  // ✅ FETCH MEMBERS FOR AUTHOR SELECT
  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    const { data } = await supabase.from("members").select("id, name");
    setMembers(data || []);
  };

  // INPUT HANDLER
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // MULTIPLE IMAGE HANDLER
  const handleImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    setImages(files);
    setPreview(files.map((file) => URL.createObjectURL(file)));
  };

  // UPLOAD MULTIPLE IMAGES
  const uploadImages = async () => {
    const urls: string[] = [];

    for (const file of images) {
      const fileName = `blog-${Date.now()}-${file.name}`;

      const { error } = await supabase.storage
        .from("blog-images")
        .upload(fileName, file);

      if (error) throw error;

      const { data } = supabase.storage
        .from("blog-images")
        .getPublicUrl(fileName);

      urls.push(data.publicUrl);
    }

    return urls;
  };

  // SUBMIT
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      let imageUrls: string[] = [];

      if (images.length > 0) {
        imageUrls = await uploadImages();
      }

      const { error } = await supabase.from("blog").insert([
        {
          title: form.title,
          desc: form.desc,
          about: form.about,
          category: form.category,
          author: form.author,
          location: form.location,
          date: form.date,
          img: imageUrls[0] || "", // main image
          event_pics: imageUrls,
          timeStamp: new Date().toISOString(),
        },
      ]);

      if (error) throw error;

      alert("Post created successfully 🎉");
      router.push("/dashboard/blogs");
    } catch (err: any) {
      console.error(err.message);
      alert("Error creating post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-6 text-[#02025f]">
        Create Post / Event
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* TITLE */}
        <input
          name="title"
          placeholder="Title"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
          required
        />

        {/* DESC */}
        <textarea
          name="desc"
          placeholder="Short Description"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
        />

        {/* ABOUT */}
        <textarea
          name="about"
          placeholder="Full Content"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
        />

        {/* CATEGORY */}
        <select
          name="category"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
        >
          <option value="Event">Event</option>
          <option value="Blog">Blog</option>
          <option value="Project">Project</option>
        </select>

        {/* AUTHOR */}
        <select
          name="author"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
          required
        >
          <option value="">Select Author</option>
          {members.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>

        {/* LOCATION */}
        <input
          name="location"
          placeholder="Location"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
        />

        {/* DATE */}
        <input
          type="date"
          name="date"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
        />

        {/* IMAGES */}
        <div>
          <label className="block font-medium mb-2 text-gray-700">
            Upload Images
          </label>

          <input
            type="file"
            multiple
            onChange={handleImages}
            className="text-gray-700 cursor-pointer rounded bg-[#f0f0f0] border p-2"
          />

          <div className="flex gap-3 mt-3 flex-wrap">
            {preview.map((src, i) => (
              <img
                key={i}
                src={src}
                className="w-20 h-20 object-cover rounded"
              />
            ))}
          </div>
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={loading}
          className="bg-[#02025f] text-white px-6 py-3 cursor-ponter rounded hover:bg-[#03038a]"
        >
          {loading ? "Creating..." : "Create Post"}
        </button>
      </form>
    </div>
  );
}
