// "use client";

// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { supabase } from "@/lib/supabase";

// export default function EditPage() {
//   const params = useParams();
//   const router = useRouter();

//   const type = params.type as string;
//   const id = params.id as string;

//   const [form, setForm] = useState<any>({});
//   const [loading, setLoading] = useState(false);

//   // =========================
//   // IMAGE FILES
//   // =========================
//   const [images, setImages] = useState<any>({
//     profile: null,
//     cover: null,
//     about: null,
//   });

//   // =========================
//   // IMAGE PREVIEW
//   // =========================
//   const [preview, setPreview] = useState<any>({
//     profile: "",
//     cover: "",
//     about: "",
//   });

//   // =========================
//   // FETCH DATA
//   // =========================
//   useEffect(() => {
//     const fetchData = async () => {
//       const { data, error } = await supabase
//         .from(type)
//         .select("*")
//         .eq("id", id)
//         .single();

//       if (error) {
//         console.error(error);
//         return;
//       }

//       setForm(data);

//       // preload old images
//       setPreview({
//         profile: data.profile_img || "",
//         cover: data.cover_img || "",
//         about: data.about_img || "",
//       });
//     };

//     if (type && id) {
//       fetchData();
//     }
//   }, [type, id]);

//   // =========================
//   // HANDLE TEXT CHANGE
//   // =========================
//   const handleChange = (
//     e: React.ChangeEvent<
//       HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
//     >,
//   ) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   // =========================
//   // HANDLE IMAGE CHANGE
//   // =========================
//   const handleImage = (
//     e: React.ChangeEvent<HTMLInputElement>,
//     imageType: "profile" | "cover" | "about",
//   ) => {
//     const file = e.target.files?.[0];

//     if (!file) return;

//     // save actual file
//     setImages((prev: any) => ({
//       ...prev,
//       [imageType]: file,
//     }));

//     // preview new image
//     setPreview((prev: any) => ({
//       ...prev,
//       [imageType]: URL.createObjectURL(file),
//     }));
//   };

//   // =========================
//   // UPLOAD IMAGE
//   // =========================
//   const uploadImage = async (file: File) => {
//     const fileName = `${Date.now()}-${file.name}`;

//     const { error } = await supabase.storage
//       .from("members-images")
//       .upload(fileName, file);

//     if (error) throw error;

//     const { data } = supabase.storage
//       .from("members-images")
//       .getPublicUrl(fileName);

//     return data.publicUrl;
//   };

//   // =========================
//   // SUBMIT UPDATE
//   // =========================
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     try {
//       setLoading(true);

//       let updatedData = { ...form };

//       // upload ONLY changed images

//       if (images.profile) {
//         updatedData.profile_img = await uploadImage(images.profile);
//       }

//       if (images.cover) {
//         updatedData.cover_img = await uploadImage(images.cover);
//       }

//       if (images.about) {
//         updatedData.about_img = await uploadImage(images.about);
//       }

//       const { error } = await supabase
//         .from(type)
//         .update(updatedData)
//         .eq("id", id);

//       if (error) throw error;

//       alert("Updated successfully 🎉");

//       router.push(`/dashboard/${type}`);
//     } catch (err: any) {
//       console.error(err);
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // =========================
//   // REUSABLE IMAGE FIELD
//   // =========================
//   const ImageField = ({
//     label,
//     previewUrl,
//     type,
//   }: {
//     label: string;
//     previewUrl: string;
//     type: "profile" | "cover" | "about";
//   }) => (
//     <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-4">
//       <label className="block text-sm font-semibold text-gray-700">
//         {label}
//       </label>

//       {/* EXISTING IMAGE */}
//       {previewUrl && (
//         <div>
//           <p className="text-xs text-gray-500 mb-2">Current Image</p>

//           <img
//             src={previewUrl}
//             alt={label}
//             className={`object-cover border border-gray-200 ${
//               type === "profile"
//                 ? "w-28 h-28 rounded-full"
//                 : "w-full h-52 rounded-xl"
//             }`}
//           />
//         </div>
//       )}

//       {/* NEW IMAGE */}
//       <div>
//         <p className="text-xs text-gray-500 mb-2">Upload New Image</p>

//         <input
//           type="file"
//           accept="image/*"
//           onChange={(e) => handleImage(e, type)}
//           className="w-full border border-gray-200 bg-white p-3 rounded-xl text-sm text-gray-700"
//         />
//       </div>
//     </div>
//   );

//   // =========================
//   // MEMBERS FORM
//   // =========================
//   const renderMembers = () => (
//     <>
//       {/* NAME */}
//       <div>
//         <label className="label">Full Name</label>

//         <input
//           name="name"
//           value={form.name || ""}
//           onChange={handleChange}
//           placeholder="Full Name"
//           className="input"
//         />
//       </div>

//       {/* TITLE */}
//       <div>
//         <label className="label">Title</label>

//         <input
//           name="title"
//           value={form.title || ""}
//           onChange={handleChange}
//           placeholder="Title"
//           className="input"
//         />
//       </div>

//       {/* BIO */}
//       <div>
//         <label className="label">Short Bio</label>

//         <textarea
//           name="bio"
//           value={form.bio || ""}
//           onChange={handleChange}
//           placeholder="Short Bio"
//           className="input h-28"
//         />
//       </div>

//       {/* ABOUT */}
//       <div>
//         <label className="label">About</label>

//         <textarea
//           name="about"
//           value={form.about || ""}
//           onChange={handleChange}
//           placeholder="About Member"
//           className="input h-40"
//         />
//       </div>

//       {/* ROLE */}
//       <div>
//         <label className="label">Role</label>

//         <select
//           name="role"
//           value={form.role || "member"}
//           onChange={handleChange}
//           className="input"
//         >
//           <option value="member">Member</option>
//         </select>
//       </div>

//       {/* IMAGES */}
//       <div className="grid md:grid-cols-2 gap-6">
//         <ImageField
//           label="Profile Image"
//           previewUrl={preview.profile}
//           type="profile"
//         />

//         <ImageField
//           label="Cover Image"
//           previewUrl={preview.cover}
//           type="cover"
//         />
//       </div>

//       <ImageField label="About Image" previewUrl={preview.about} type="about" />
//     </>
//   );

//   // =========================
//   // BLOGS FORM
//   // =========================
//   const renderBlogs = () => (
//     <>
//       {/* TITLE */}
//       <div>
//         <label className="label">Title</label>

//         <input
//           name="title"
//           value={form.title || ""}
//           onChange={handleChange}
//           placeholder="Blog Title"
//           className="input"
//         />
//       </div>

//       {/* CONTENT */}
//       <div>
//         <label className="label">Content</label>

//         <textarea
//           name="content"
//           value={form.content || ""}
//           onChange={handleChange}
//           placeholder="Blog Content"
//           className="input h-56"
//         />
//       </div>

//       {/* COVER IMAGE */}
//       <ImageField label="Cover Image" previewUrl={preview.cover} type="cover" />
//     </>
//   );

//   return (
//     <div className="max-w-4xl mx-auto px-4 md:px-0 pb-24">
//       {/* PAGE HEADER */}
//       <div className="mb-8">
//         <h1 className="text-3xl font-bold text-[#02025f] capitalize">
//           Edit {type}
//         </h1>

//         <p className="text-gray-500 mt-2">
//           Update information, images and content.
//         </p>
//       </div>

//       {/* FORM */}
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white border border-gray-100 shadow-sm rounded-3xl p-6 md:p-8 space-y-6"
//       >
//         {type === "members" && renderMembers()}

//         {type === "blogs" && renderBlogs()}

//         {/* SUBMIT */}
//         <div className="pt-4">
//           <button
//             type="submit"
//             disabled={loading}
//             className="bg-[#02025f] hover:bg-[#03038a] transition text-white px-8 py-3 rounded-xl font-medium"
//           >
//             {loading ? "Saving Changes..." : "Save Changes"}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }


"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function CreateMember() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    title: "",
    bio: "",
    about: "",
    role: "member",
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

    setImages((prev) => ({ ...prev, [type]: file }));
    setPreview((prev) => ({
      ...prev,
      [type]: URL.createObjectURL(file),
    }));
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
          about: form.about,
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
      <h2 className="text-2xl font-bold mb-6 text-[#02025f]">Create Member</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* NAME */}
        <input
          name="name"
          placeholder="Full Name"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
          required
        />

        {/* TITLE */}
        <input
          name="title"
          placeholder="Title"
          className="w-full border p-3 rounded text-gray-700  "
          onChange={handleChange}
        />

        {/* BIO */}
        <textarea
          name="bio"
          placeholder="Short Bio"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
        />

        {/* ABOUT */}
        <textarea
          name="about"
          placeholder="About Member"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
        />

        {/* ROLE */}
        <select
          name="role"
          className="w-full border p-3 rounded text-gray-700"
          onChange={handleChange}
        >
          <option value="member">Member</option>
          {/* <option value="founder">Founder</option> */}
        </select>

        {/* PROFILE IMAGE */}
        <div>
          <label className="block font-medium text-gray-700 mb-2">Profile Image</label>
          <input type="file" onChange={(e) => handleImage(e, "profile")} className="text-gray-700 cursor-pointer rounded bg-[#f0f0f0] border p-2" />
          {preview.profile && (
            <img
              src={preview.profile}
              className="mt-3 w-24 h-24 rounded-full object-cover "
            />
          )}
        </div>

        {/* COVER IMAGE */}
        <div>
          <label className="block font-medium  text-gray-700 mb-2">Cover Image</label>
          <input type="file" onChange={(e) => handleImage(e, "cover")} className="text-gray-700 cursor-pointer rounded bg-[#f0f0f0] border p-2" />
          {preview.cover && (
            <img
              src={preview.cover}
              className="mt-3 w-full h-32 object-cover rounded-lg"
            />
          )}
        </div>

        {/* ABOUT IMAGE */}
        <div>
          <label className="block font-medium mb-2 text-gray-700">About Image</label>
          <input type="file" onChange={(e) => handleImage(e, "about")} className="text-gray-700 cursor-pointer rounded bg-[#f0f0f0] border p-2" />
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