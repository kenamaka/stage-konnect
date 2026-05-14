"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function EditPage() {
  const params = useParams();
  const router = useRouter();

  const type = params.type as string;
  const id = params.id as string;

  const [form, setForm] = useState<any>({});
  const [loading, setLoading] = useState(false);

  // IMAGE FILES
  const [images, setImages] = useState<any>({
    profile: null,
    cover: null,
    about: null,
  });

  // IMAGE PREVIEW
  const [preview, setPreview] = useState<any>({
    profile: "",
    cover: "",
    about: "",
  });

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

      setForm(data);

      // preload previews
      setPreview({
        profile: data.profile_img || "",
        cover: data.cover_img || "",
        about: data.about_img || "",
      });
    };

    if (type && id) fetchData();
  }, [type, id]);

  // =========================
  // TEXT CHANGE
  // =========================
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // IMAGE CHANGE
  // =========================
  const handleImage = (
    e: React.ChangeEvent<HTMLInputElement>,
    imageType: "profile" | "cover" | "about",
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setImages((prev: any) => ({
      ...prev,
      [imageType]: file,
    }));

    setPreview((prev: any) => ({
      ...prev,
      [imageType]: URL.createObjectURL(file),
    }));
  };

  // =========================
  // UPLOAD IMAGE
  // =========================
  const uploadImage = async (file: File) => {
    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from("members-images")
      .upload(fileName, file);

    if (error) throw error;

    const { data } = supabase.storage
      .from("members-images")
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  // =========================
  // UPDATE
  // =========================
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      setLoading(true);

      let updatedData = { ...form };

      // upload changed images only
      if (images.profile) {
        updatedData.profile_img = await uploadImage(images.profile);
      }

      if (images.cover) {
        updatedData.cover_img = await uploadImage(images.cover);
      }

      if (images.about) {
        updatedData.about_img = await uploadImage(images.about);
      }

      const { error } = await supabase
        .from(type)
        .update(updatedData)
        .eq("id", id);

      if (error) throw error;

      alert("Updated successfully 🎉");

      router.push(`/dashboard/${type}`);
    } catch (err: any) {
      console.error(err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // IMAGE FIELD
  // =========================
  const ImageField = ({ label, previewUrl, type }: any) => (
    <div className="space-y-3">
      <label className="block font-medium text-gray-700">{label}</label>

      <input
        type="file"
        onChange={(e) => handleImage(e, type)}
        className="text-sm border p-2 rounded-lg bg-gray-50 w-full"
      />

      {previewUrl && (
        <img
          src={previewUrl}
          className={`rounded-xl border object-cover ${
            type === "profile" ? "w-28 h-28 rounded-full" : "w-full h-48"
          }`}
        />
      )}
    </div>
  );

  // =========================
  // MEMBERS FORM
  // =========================
  const renderMembers = () => (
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

      <textarea
        name="bio"
        value={form.bio || ""}
        onChange={handleChange}
        placeholder="Short Bio"
        className="input h-28"
      />

      <textarea
        name="about"
        value={form.about || ""}
        onChange={handleChange}
        placeholder="About"
        className="input h-40"
      />

      <div className="grid md:grid-cols-2 gap-6">
        <ImageField
          label="Profile Image"
          previewUrl={preview.profile}
          type="profile"
        />

        <ImageField
          label="Cover Image"
          previewUrl={preview.cover}
          type="cover"
        />
      </div>

      <ImageField label="About Image" previewUrl={preview.about} type="about" />
    </>
  );

  // =========================
  // BLOGS FORM
  // =========================
  const renderBlogs = () => (
    <>
      <input
        name="title"
        value={form.title || ""}
        onChange={handleChange}
        placeholder="Title"
        className="input"
      />

      <textarea
        name="content"
        value={form.content || ""}
        onChange={handleChange}
        placeholder="Content"
        className="input h-48"
      />

      <ImageField label="Cover Image" previewUrl={preview.cover} type="cover" />
    </>
  );

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h1 className="text-3xl font-bold mb-8 capitalize text-[#02025f]">
        Edit {type}
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-sm border space-y-6"
      >
        {type === "members" && renderMembers()}
        {type === "blogs" && renderBlogs()}

        <button
          type="submit"
          disabled={loading}
          className="bg-[#02025f] hover:bg-[#03038a] transition text-white px-6 py-3 rounded-xl"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
