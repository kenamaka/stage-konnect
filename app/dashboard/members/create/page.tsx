"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import CropModal from "@/src/components/CropModal";
export default function CreateMember() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    title: "",
    bio: "",
    // about: "",
    role: "member",
    pgraph_one: "",
    pgraph_two: "",
    pgraph_three: "",
  });

  const [images, setImages] = useState({
    profile: null as File | null,
    cover: null as File | null,
    about: null as File | null,
  });

  const [preview, setPreview] = useState({
    profile: "",
    cover: "",
    about: "",
  });

  const [loading, setLoading] = useState(false);

  const [cropImage, setCropImage] = useState("");

  const [cropType, setCropType] = useState<
    "profile" | "cover" | "about" | null
  >(null);

  const aspectRatios = {
    profile: 1 / 1,
    cover: 16 / 5,
    about: 4 / 3,
  };

  // TEXT INPUT
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // IMAGE HANDLER
  const handleImage = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "profile" | "cover" | "about",
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    setCropImage(imageUrl);
    setCropType(type);
  };

  const handleCropDone = async (file: File) => {
    if (!cropType) return;

    setImages((prev) => ({
      ...prev,
      [cropType]: file,
    }));

    setPreview((prev) => ({
      ...prev,
      [cropType]: URL.createObjectURL(file),
    }));

    setCropImage("");
    setCropType(null);
  };

  // UPLOAD FUNCTION
  const uploadImage = async (file: File) => {
    const fileName = `member-${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from("members-images")
      .upload(fileName, file);

    if (error) throw error;

    const { data } = supabase.storage
      .from("members-images")
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  // SUBMIT
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      let profileUrl = "";
      let coverUrl = "";
      let aboutUrl = "";

      if (images.profile) {
        profileUrl = await uploadImage(images.profile);
      }

      if (images.cover) {
        coverUrl = await uploadImage(images.cover);
      }

      if (images.about) {
        aboutUrl = await uploadImage(images.about);
      }

      const slug = form.name.toLowerCase().replace(/\s+/g, "-");

      const { error } = await supabase.from("members").insert([
        {
          id: slug,
          name: form.name,
          title: form.title,
          bio: form.bio,
          pgraph_one: form.pgraph_one,
          pgraph_two: form.pgraph_two,
          pgraph_three: form.pgraph_three,
          role: form.role,
          profile_img: profileUrl,
          cover_img: coverUrl,
          about_img: aboutUrl,
        },
      ]);

      if (error) throw error;

      alert("Member created successfully 🎉");

      router.push("/dashboard/members");
    } catch (err: any) {
      console.error("FULL ERROR:", err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
      {cropImage && cropType && (
        <CropModal
          image={cropImage}
          aspect={aspectRatios[cropType]}
          onClose={() => {
            setCropImage("");
            setCropType(null);
          }}
          onDone={handleCropDone}
        />
      )}
      <h2 className="text-2xl font-bold mb-6 text-[#02025f]">Create Member</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* NAME */}
        <input
          name="name"
          placeholder="Full Name"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
          required
          value={form.name}
        />

        {/* TITLE */}
        <input
          name="title"
          placeholder="Title"
          className="w-full border p-3 rounded text-gray-700  "
          onChange={handleChange}
          value={form.title}
          required
        />

        {/* BIO */}
        <textarea
          name="bio"
          placeholder="Short Bio"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
          value={form.bio}
          required
        />

        {/* ABOUT */}
        <textarea
          name="pgraph_one"
          placeholder="About Member"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
          value={form.pgraph_one}
          required
        />
        <textarea
          name="pgraph_two"
          placeholder="About Member"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
          value={form.pgraph_two}
        />
        <textarea
          name="pgraph_three"
          placeholder="About Member"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
          value={form.pgraph_three}
        />

        {/* ROLE */}
        <select
          name="role"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
          value={form.role}
        >
          <option value="member">Member</option>
          {/* <option value="founder">Founder</option> */}
        </select>

        {/* PROFILE IMAGE */}
        <div>
          <label className="block font-medium text-gray-700 mb-2">
            Profile Image
          </label>
          <input
            type="file"
            onChange={(e) => handleImage(e, "profile")}
            className="text-gray-700 cursor-pointer rounded bg-[#f0f0f0] border p-2"
          />
          {preview.profile && (
            <img
              src={preview.profile}
              className="mt-3 w-24 h-24 rounded-full object-cover "
            />
          )}
        </div>

        {/* COVER IMAGE */}
        <div>
          <label className="block font-medium  text-gray-700 mb-2">
            Cover Image
          </label>
          <input
            type="file"
            onChange={(e) => handleImage(e, "cover")}
            className="text-gray-700 cursor-pointer rounded bg-[#f0f0f0] border p-2"
          />
          {preview.cover && (
            <img
              src={preview.cover}
              className="mt-3 w-full h-32 object-cover rounded-lg"
            />
          )}
        </div>

        {/* ABOUT IMAGE */}
        <div>
          <label className="block font-medium mb-2 text-gray-700">
            About Image
          </label>
          <input
            type="file"
            onChange={(e) => handleImage(e, "about")}
            className="text-gray-700 cursor-pointer rounded bg-[#f0f0f0] border p-2"
          />
          {preview.about && (
            <img
              src={preview.about}
              className="mt-3 w-full h-32 object-cover rounded-lg"
            />
          )}
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={loading}
          className="bg-[#02025f] text-white px-6 py-3 cursor-pointer rounded hover:bg-[#03038a] transition"
        >
          {loading ? "Creating..." : "Create Member"}
        </button>
      </form>
    </div>
  );
}
