// "use client";

// import { useEffect, useState } from "react";
// import { supabase } from "@/lib/supabase";
// import { useRouter } from "next/navigation";

// type Member = {
//   id: string;
//   name: string;
// };

// export default function CreatePost() {
//   const router = useRouter();

//   const [members, setMembers] = useState<Member[]>([]);
//   const [loading, setLoading] = useState(false);

//   // ✅ AUTHOR SEARCH STATE
//   const [search, setSearch] = useState("Admin");
//   const [open, setOpen] = useState(false);

//   const [form, setForm] = useState({
//     title: "",
//     desc: "",
//     about: "",
//     category: "Event",
//     author: "Admin", // ✅ default
//     location: "",
//     date: "",
//   });

//   const [images, setImages] = useState<File[]>([]);
//   const [preview, setPreview] = useState<string[]>([]);

//   // ✅ FETCH MEMBERS
//   useEffect(() => {
//     fetchMembers();
//   }, []);

//   const fetchMembers = async () => {
//     const { data } = await supabase.from("members").select("id, name");
//     setMembers(data || []);
//   };

//   // ✅ CLOSE DROPDOWN ON OUTSIDE CLICK
//   useEffect(() => {
//     const handleClickOutside = () => setOpen(false);
//     document.addEventListener("click", handleClickOutside);
//     return () => document.removeEventListener("click", handleClickOutside);
//   }, []);

//   // INPUT HANDLER
//   const handleChange = (
//     e: React.ChangeEvent<
//       HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
//     >,
//   ) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // ✅ AUTHOR LIST (Admin + Members)
//   const allAuthors = [{ id: "Admin", name: "Admin" }, ...members];

//   const filteredMembers = allAuthors.filter((m) =>
//     m.name.toLowerCase().includes(search.toLowerCase()),
//   );

//   // IMAGE HANDLER
//   const handleImages = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = Array.from(e.target.files || []);
//     setImages(files);
//     setPreview(files.map((file) => URL.createObjectURL(file)));
//   };

//   // UPLOAD IMAGES
//   const uploadImages = async () => {
//     const urls: string[] = [];

//     for (const file of images) {
//       const fileName = `blog-${Date.now()}-${file.name}`;

//       const { error } = await supabase.storage
//         .from("blog-images")
//         .upload(fileName, file);

//       if (error) throw error;

//       const { data } = supabase.storage
//         .from("blog-images")
//         .getPublicUrl(fileName);

//       urls.push(data.publicUrl);
//     }

//     return urls;
//   };

//   // SUBMIT
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     try {
//       setLoading(true);

//       let imageUrls: string[] = [];

//       if (images.length > 0) {
//         imageUrls = await uploadImages();
//       }

//       const { error } = await supabase.from("blogs").insert([
//         {
//           title: form.title,
//           desc: form.desc,
//           about: form.about,
//           category: form.category,
//           author: form.author,
//           location: form.location,
//           date: form.date,
//           img: imageUrls[0] || "",
//           event_pics: imageUrls,
//           timeStamp: new Date().toISOString(),
//         },
//       ]);

//       if (error) throw error;

//       alert("Post created successfully 🎉");
//       router.push("/dashboard/blogs");
//     } catch (err: any) {
//       console.error(err);
//       alert("Error creating post");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
//       <h2 className="text-2xl font-bold mb-6 text-[#02025f]">
//         Create Post / Event
//       </h2>

//       <form onSubmit={handleSubmit} className="space-y-5">
//         {/* TITLE */}
//         <input
//           name="title"
//           placeholder="Title"
//           className="w-full border text-gray-700 p-3 rounded"
//           onChange={handleChange}
//           required
//         />

//         {/* DESC */}
//         <textarea
//           name="desc"
//           placeholder="Short Description"
//           className="w-full border text-gray-700 p-3 rounded"
//           onChange={handleChange}
//         />

//         {/* ABOUT */}
//         <textarea
//           name="about"
//           placeholder="Full Content"
//           className="w-full border text-gray-700 p-3 rounded"
//           onChange={handleChange}
//         />

//         {/* CATEGORY */}
//         <select
//           name="category"
//           className="w-full border p-3 text-gray-700 rounded"
//           onChange={handleChange}
//         >
//           <option value="Event">Event</option>
//           <option value="Blog">Blog</option>
//           <option value="Project">Project</option>
//         </select>

//         {/* ✅ AUTHOR SEARCH */}
//         <div className="relative">
//           <label className="block mb-2 text-gray-700 font-medium">Author</label>

//           <input
//             type="text"
//             placeholder="Search author..."
//             className="w-full border text-gray-700 p-3 rounded"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             onFocus={() => setOpen(true)}
//             onClick={(e) => e.stopPropagation()}
//           />

//           {open && (
//             <div className="absolute z-50 bg-white border w-full text-gray-700 mt-1 max-h-48 overflow-y-auto rounded shadow">
//               {filteredMembers.length > 0 ? (
//                 filteredMembers.map((m) => (
//                   <div
//                     key={m.id}
//                     onClick={() => {
//                       setForm({ ...form, author: m.id });
//                       setSearch(m.name);
//                       setOpen(false);
//                     }}
//                     className="p-3 hover:bg-gray-100 cursor-pointer flex justify-between"
//                   >
//                     <span>{m.name}</span>

//                     {m.id === "Admin" && (
//                       <span className="text-xs text-blue-500">System</span>
//                     )}
//                   </div>
//                 ))
//               ) : (
//                 <p className="p-3 text-gray-400">No results</p>
//               )}
//             </div>
//           )}
//         </div>

//         {/* LOCATION */}
//         <input
//           name="location"
//           placeholder="Location"
//           className="w-full border p-3 text-gray-700 rounded"
//           onChange={handleChange}
//         />

//         {/* DATE */}
//         <input
//           type="date"
//           name="date"
//           className="w-full border text-gray-700 p-3 rounded"
//           onChange={handleChange}
//         />

//         {/* IMAGES */}
//         <div>
//           <label className="block font-medium mb-2 text-gray-700">Upload Images</label>
//           <input
//             type="file"
//             className="text-gray-700 cursor-pointer rounded bg-[#f0f0f0] border p-2"
//             multiple
//             onChange={handleImages}
//           />

//           <div className="flex gap-3 mt-3 flex-wrap">
//             {preview.map((src, i) => (
//               <img
//                 key={i}
//                 src={src}
//                 className="w-20 h-20 object-cover rounded"
//               />
//             ))}
//           </div>
//         </div>

//         {/* SUBMIT */}
//         <button
//           type="submit"
//           disabled={loading}
//           className="bg-[#02025f] text-white px-6 py-3 rounded hover:bg-[#03038a]"
//         >
//           {loading ? "Creating..." : "Create Post"}
//         </button>
//       </form>
//     </div>
//   );
// }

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

  const [search, setSearch] = useState("Admin");
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    about: "",
    category: "Event",
    author: "Admin",
    member_id: null as string | null,
    location: "",
    date: "",
  });

  const [images, setImages] = useState<File[]>([]);
  const [preview, setPreview] = useState<string[]>([]);

  // FETCH MEMBERS
  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    const { data } = await supabase.from("members").select("id, name");
    setMembers(data || []);
  };

  // CLOSE DROPDOWN
  useEffect(() => {
    const handleClickOutside = () => setOpen(false);
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // HANDLE INPUT
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // AUTHORS (Admin + members)
  const allAuthors = [{ id: "Admin", name: "Admin" }, ...members];

  const filteredMembers = allAuthors.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()),
  );

  // HANDLE IMAGES
  const handleImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setImages(files);
    setPreview(files.map((file) => URL.createObjectURL(file)));
  };

  // UPLOAD IMAGES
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

  // SUBMIT FORM
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      let imageUrls: string[] = [];

      if (images.length > 0) {
        imageUrls = await uploadImages();
      }

      const { error } = await supabase.from("blogs").insert([
        {
          title: form.title,
          description: form.description,
          about: form.about,
          category: form.category,
          author: form.author,
          member_id: form.member_id,
          location: form.location,
          date: form.date || null,
          image_url: imageUrls[0] || null,
          event_pics: imageUrls.length ? imageUrls : null,
        },
      ]);

      if (error) throw error;

      alert("Post created successfully 🎉");
      router.push("/dashboard/blogs");
    } catch (err) {
      console.error(err);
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
          className="w-full border text-gray-700 p-3 rounded"
          onChange={handleChange}
          required
        />

        {/* DESCRIPTION */}
        <textarea
          name="description"
          placeholder="Short Description"
          className="w-full border text-gray-700 p-3 rounded"
          onChange={handleChange}
        />

        {/* ABOUT */}
        <textarea
          name="about"
          placeholder="Full Content"
          className="w-full border text-gray-700 p-3 rounded"
          onChange={handleChange}
        />

        {/* CATEGORY */}
        <select
          name="category"
          className="w-full border p-3 text-gray-700 rounded"
          onChange={handleChange}
        >
          <option value="Event">Event</option>
          <option value="Blog">Blog</option>
          <option value="Project">Project</option>
        </select>

        {/* AUTHOR SEARCH */}
        <div className="relative">
          <label className="block mb-2 text-gray-700 font-medium">Author</label>

          <input
            type="text"
            placeholder="Search author..."
            className="w-full border text-gray-700 p-3 rounded"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => setOpen(true)}
            onClick={(e) => e.stopPropagation()}
          />

          {open && (
            <div className="absolute z-50 bg-white border w-full text-gray-700 mt-1 max-h-48 overflow-y-auto rounded shadow">
              {filteredMembers.length > 0 ? (
                filteredMembers.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => {
                      setForm({
                        ...form,
                        author: m.name,
                        member_id: m.id === "Admin" ? null : m.id,
                      });
                      setSearch(m.name);
                      setOpen(false);
                    }}
                    className="p-3 hover:bg-gray-100 cursor-pointer flex justify-between"
                  >
                    <span>{m.name}</span>

                    {m.id === "Admin" && (
                      <span className="text-xs text-blue-500">System</span>
                    )}
                  </div>
                ))
              ) : (
                <p className="p-3 text-gray-400">No results</p>
              )}
            </div>
          )}
        </div>

        {/* LOCATION */}
        <input
          name="location"
          placeholder="Location"
          className="w-full border p-3 text-gray-700 rounded"
          onChange={handleChange}
        />

        {/* DATE */}
        <input
          type="date"
          name="date"
          className="w-full border text-gray-700 p-3 rounded"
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
            className="text-gray-700 cursor-pointer rounded bg-[#f0f0f0] border p-2"
            onChange={handleImages}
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
          className="bg-[#02025f] text-white px-6 py-3 rounded hover:bg-[#03038a]"
        >
          {loading ? "Creating..." : "Create Post"}
        </button>
      </form>
    </div>
  );
}