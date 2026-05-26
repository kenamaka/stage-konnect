"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type ImageType = "profile" | "cover" | "about" | "blog";

export default function EditPage() {
  const params = useParams();
  const router = useRouter();

  const type = params.type as string; // members or blogs
  const id = params.id as string;

  const [form, setForm] = useState<any>({});
  const [loading, setLoading] = useState(false);

  // =========================
  // IMAGE FILES
  // =========================
  const [images, setImages] = useState<any>({
    profile: null,
    cover: null,
    about: null,
    blog: null,
  });

  // =========================
  // IMAGE PREVIEW
  // =========================
  const [preview, setPreview] = useState<any>({
    profile: "",
    cover: "",
    about: "",
    blog: "",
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

      // preload existing images
      setPreview({
        profile: data.profile_img || "",
        cover: data.cover_img || "",
        about: data.about_img || "",
        blog: data.image_url || "",
      });
    };

    if (type && id) {
      fetchData();
    }
  }, [type, id]);

  // =========================
  // HANDLE INPUT CHANGE
  // =========================
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // HANDLE IMAGE CHANGE
  // =========================
  const handleImage = (
    e: React.ChangeEvent<HTMLInputElement>,
    imageType: ImageType,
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
  const uploadImage = async (
    file: File,
    bucket: "members-images" | "blog-images",
  ) => {
    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from(bucket)
      .upload(fileName, file);

    if (error) throw error;

    const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);

    return data.publicUrl;
  };

  // =========================
  // HANDLE UPDATE
  // =========================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      let updatedData = { ...form };

      // =========================
      // BLOG IMAGES
      // =========================
      if (type === "blogs") {
        if (images.blog) {
          const imageUrl = await uploadImage(images.blog, "blog-images");

          updatedData.image_url = imageUrl;
          updatedData.event_pics = [imageUrl];
        }
      }

      // =========================
      // MEMBER IMAGES
      // =========================
      if (type === "members") {
        if (images.profile) {
          updatedData.profile_img = await uploadImage(
            images.profile,
            "members-images",
          );
        }

        if (images.cover) {
          updatedData.cover_img = await uploadImage(
            images.cover,
            "members-images",
          );
        }

        if (images.about) {
          updatedData.about_img = await uploadImage(
            images.about,
            "members-images",
          );
        }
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
  // IMAGE FIELD COMPONENT
  // =========================
  const ImageField = ({
    label,
    previewUrl,
    type,
  }: {
    label: string;
    previewUrl: string;
    type: ImageType;
  }) => (
    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-4">
      <label className="block text-sm font-semibold text-gray-700">
        {label}
      </label>

      {/* CURRENT IMAGE */}
      {previewUrl && (
        <div>
          <p className="text-xs text-gray-500 mb-2">Current Image</p>

          <img
            src={previewUrl}
            alt={label}
            className={`object-cover border border-gray-200 ${
              type === "profile"
                ? "w-28 h-28 rounded-full"
                : "w-full h-52 rounded-xl"
            }`}
          />
        </div>
      )}

      {/* UPLOAD NEW IMAGE */}
      <div>
        <p className="text-xs text-gray-500 mb-2">Upload New Image</p>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => handleImage(e, type)}
          className="w-full border border-gray-200 bg-white p-3 rounded-xl text-sm text-gray-700"
        />
      </div>
    </div>
  );

  // =========================
  // MEMBERS FORM
  // =========================
  const renderMembers = () => (
    <>
      {/* NAME */}
      <div>
        <label className="label">Full Name</label>

        <input
          name="name"
          value={form.name || ""}
          onChange={handleChange}
          placeholder="Full Name"
          className="input"
        />
      </div>

      {/* TITLE */}
      <div>
        <label className="label">Title</label>

        <input
          name="title"
          value={form.title || ""}
          onChange={handleChange}
          placeholder="Title"
          className="input"
        />
      </div>

      {/* BIO */}
      <div>
        <label className="label">Short Bio</label>

        <textarea
          name="bio"
          value={form.bio || ""}
          onChange={handleChange}
          placeholder="Short Bio"
          className="input h-28"
        />
      </div>

      {/* ABOUT */}
      <div>
        <label className="label">About</label>

        <textarea
          name="pgraph_one"
          value={form.pgraph_one || ""}
          onChange={handleChange}
          placeholder="Paragraph 1"
          className="input h-40"
        />
         <textarea
          name="pgraph_two"
          value={form.pgraph_two || ""}
          onChange={handleChange}
          placeholder="Paragraph 2"
          className="input h-40"
        />
         <textarea
          name="pgraph_three"
          value={form.pgraph_three || ""}
          onChange={handleChange}
          placeholder="Paragraph 3"
          className="input h-40"
        />
      </div>

      {/* ROLE */}
      <div>
        <label className="label">Role</label>

        <select
          name="role"
          value={form.role || "member"}
          onChange={handleChange}
          className="input"
        >
          <option value="member">Member</option>
        </select>
      </div>

      {/* PROFILE + COVER */}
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

      {/* ABOUT IMAGE */}
      <ImageField label="About Image" previewUrl={preview.about} type="about" />
    </>
  );

  // =========================
  // BLOGS FORM
  // =========================
  const renderBlogs = () => (
    <>
      {/* TITLE */}
      <div>
        <label className="label">Title</label>

        <input
          name="title"
          value={form.title || ""}
          onChange={handleChange}
          placeholder="Blog Title"
          className="input"
        />
      </div>

      {/* DESCRIPTION */}
      <div>
        <label className="label">Short Description</label>

        <textarea
          name="description"
          value={form.description || ""}
          onChange={handleChange}
          placeholder="Short Description"
          className="input h-28"
        />
      </div>

      {/* ABOUT */}
      <div>
        <label className="label">Full Content</label>

        <textarea
          name="about"
          value={form.about || ""}
          onChange={handleChange}
          placeholder="Full Content"
          className="input h-56"
        />
      </div>

      {/* CATEGORY */}
      <div>
        <label className="label">Category</label>

        <select
          name="category"
          value={form.category || "Event"}
          onChange={handleChange}
          className="input"
        >
          <option value="Event">Event</option>
          <option value="Blog">Blog</option>
          <option value="Project">Project</option>
        </select>
      </div>

      {/* AUTHOR */}
      <div>
        <label className="label">Author</label>

        <input
          name="author"
          value={form.author || ""}
          onChange={handleChange}
          placeholder="Author"
          className="input"
        />
      </div>

      {/* LOCATION */}
      <div>
        <label className="label">Location</label>

        <input
          name="location"
          value={form.location || ""}
          onChange={handleChange}
          placeholder="Location"
          className="input"
        />
      </div>

      {/* DATE */}
      <div>
        <label className="label">Date</label>

        <input
          type="date"
          name="date"
          value={form.date || ""}
          onChange={handleChange}
          className="input"
        />
      </div>

      {/* BLOG IMAGE */}
      <ImageField label="Main Image" previewUrl={preview.blog} type="blog" />
    </>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-0 pb-24">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#02025f] capitalize">
          Edit {type}
        </h1>

        <p className="text-gray-500 mt-2">
          Update information, images and content.
        </p>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-100 shadow-sm rounded-3xl p-6 md:p-8 space-y-6"
      >
        {type === "members" && renderMembers()}

        {type === "blogs" && renderBlogs()}

        {/* BUTTON */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-[#02025f] hover:bg-[#03038a] transition text-white px-8 py-3 rounded-xl font-medium"
          >
            {loading ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
