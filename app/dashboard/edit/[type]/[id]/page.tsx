"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function EditPage() {
  const params = useParams();
  const router = useRouter();

  const type = params.type as string; // "members" or "blogs"
  const id = params.id as string;

  const [form, setForm] = useState<any>({});
  const [loading, setLoading] = useState(false);

  // =========================
  // FETCH DATA
  // =========================
  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from(type)
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error(error);
        return;
      }

      if (data) setForm(data);
    };

    if (type && id) fetchData();
  }, [type, id]);

  // =========================
  // HANDLE CHANGE
  // =========================
  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // =========================
  // UPDATE
  // =========================
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from(type).update(form).eq("id", id);

    if (error) {
      console.error(error);
      setLoading(false);
      return;
    }

    setLoading(false);
    router.push(`/dashboard/${type}`);
  };

  // =========================
  // FIELD RENDERING
  // =========================
  const renderFields = () => {
    if (type === "members") {
      return (
        <>
          <input
            name="name"
            value={form.name || ""}
            onChange={handleChange}
            placeholder="Full Name"
            className="input"
          />

          <input
            name="title"
            value={form.title || ""}
            onChange={handleChange}
            placeholder="Title"
            className="input"
          />

          <input
            name="bio"
            value={form.bio || ""}
            onChange={handleChange}
            placeholder="Short Bio"
            className="input"
          />

          <textarea
            name="about"
            value={form.about || ""}
            onChange={handleChange}
            placeholder="About Member"
            className="input h-32"
          />
        </>
      );
    }

    if (type === "blogs") {
      return (
        <>
          <input
            name="title"
            value={form.title || ""}
            onChange={handleChange}
            placeholder="Blog Title"
            className="input"
          />

          <input
            name="cover_img"
            value={form.cover_img || ""}
            onChange={handleChange}
            placeholder="Cover Image URL"
            className="input"
          />

          {form.cover_img && (
            <img
              src={form.cover_img}
              className="w-full h-40 object-cover rounded"
            />
          )}

          <textarea
            name="content"
            value={form.content || ""}
            onChange={handleChange}
            placeholder="Content"
            className="input h-40"
          />
        </>
      );
    }

    return <p>Invalid type</p>;
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6 text-[#02025f] capitalize">
        Edit {type}
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-white p-6 rounded-xl shadow"
      >
        {renderFields()}

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
