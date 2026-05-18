"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import CropModal from "@/src/components/CropModal";

export default function EditPage() {
const params = useParams();
const router = useRouter();

const type = params.type as string;
const id = params.id as string;

const [form, setForm] = useState<any>({});
const [loading, setLoading] = useState(false);

// =========================
// CROP STATES
// =========================
const [cropImage, setCropImage] = useState("");

const [cropType, setCropType] = useState<
"profile" | "cover" | "about" | null

> (null);

// =========================
// IMAGE FILES
// =========================
const [images, setImages] = useState<any>({
profile: null,
cover: null,
about: null,
});

// =========================
// IMAGE PREVIEW
// =========================
const [preview, setPreview] = useState<any>({
profile: "",
cover: "",
about: "",
});

// =========================
// ASPECT RATIOS
// =========================
const aspectRatios = {
profile: 1 / 1,
cover: 16 / 5,
about: 4 / 3,
};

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

  setPreview({
    profile: data.profile_img || "",
    cover: data.cover_img || "",
    about: data.about_img || "",
  });
};

if (type && id) {
  fetchData();
}

}, [type, id]);

// =========================
// HANDLE TEXT CHANGE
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
// HANDLE IMAGE PICK
// =========================
const handleImage = (
e: React.ChangeEvent<HTMLInputElement>,
imageType: "profile" | "cover" | "about",
) => {
const file = e.target.files?.[0];

if (!file) return;

const imageUrl = URL.createObjectURL(file);

setCropImage(imageUrl);

setCropType(imageType);

};

// =========================
// HANDLE CROP COMPLETE
// =========================
const handleCropDone = async (file: File) => {
if (!cropType) return;

setImages((prev: any) => ({
  ...prev,
  [cropType]: file,
}));

setPreview((prev: any) => ({
  ...prev,
  [cropType]: URL.createObjectURL(file),
}));

setCropImage("");

setCropType(null);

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
// SUBMIT UPDATE
// =========================
const handleSubmit = async (e: React.FormEvent) => {
e.preventDefault();

try {
  setLoading(true);

  let updatedData = { ...form };

  if (images.profile) {
    updatedData.profile_img = await uploadImage(
      images.profile,
    );
  }

  if (images.cover) {
    updatedData.cover_img = await uploadImage(
      images.cover,
    );
  }

  if (images.about) {
    updatedData.about_img = await uploadImage(
      images.about,
    );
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
// REUSABLE IMAGE FIELD
// =========================
const ImageField = ({
label,
previewUrl,
type,
}: {
label: string;
previewUrl: string;
type: "profile" | "cover" | "about";
}) => ( <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-4"> <label className="block text-sm font-semibold text-gray-700">
{label} </label>

  {previewUrl && (
    <div>
      <p className="text-xs text-gray-500 mb-2">
        Current Image
      </p>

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

  <div>
    <p className="text-xs text-gray-500 mb-2">
      Upload New Image
    </p>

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
<> <div> <label className="label">Full Name</label>

    <input
      name="name"
      value={form.name || ""}
      onChange={handleChange}
      placeholder="Full Name"
      className="input"
    />
  </div>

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

  <div>
    <label className="label">About</label>

    <textarea
      name="about"
      value={form.about || ""}
      onChange={handleChange}
      placeholder="About Member"
      className="input h-40"
    />
  </div>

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

  <ImageField
    label="About Image"
    previewUrl={preview.about}
    type="about"
  />
</>

);

// =========================
// BLOGS FORM
// =========================
const renderBlogs = () => (
<> <div> <label className="label">Title</label>

    <input
      name="title"
      value={form.title || ""}
      onChange={handleChange}
      placeholder="Blog Title"
      className="input"
    />
  </div>

  <div>
    <label className="label">Content</label>

    <textarea
      name="content"
      value={form.content || ""}
      onChange={handleChange}
      placeholder="Blog Content"
      className="input h-56"
    />
  </div>

  <ImageField
    label="Cover Image"
    previewUrl={preview.cover}
    type="cover"
  />
</>

);

return ( <div className="max-w-4xl mx-auto px-4 md:px-0 pb-24">
{/* CROP MODAL */}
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

  {/* PAGE HEADER */}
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

    <div className="pt-4">
      <button
        type="submit"
        disabled={loading}
        className="bg-[#02025f] hover:bg-[#03038a] transition text-white px-8 py-3 rounded-xl font-medium"
      >
        {loading
          ? "Saving Changes..."
          : "Save Changes"}
      </button>
    </div>
  </form>
</div>

);
}
