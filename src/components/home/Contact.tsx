// "use client";

// import { motion } from "framer-motion";
// import { useState } from "react";
// import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";

// export default function ContactSection() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);

//   const [status, setStatus] = useState<{
//     type: "success" | "error" | "";
//     message: string;
//   }>({
//     type: "",
//     message: "",
//   });

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     setForm((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!form.name || !form.email || !form.message) {
//       setStatus({
//         type: "error",
//         message: "All fields are required.",
//       });
//       return;
//     }

//     setLoading(true);
//     setStatus({ type: "", message: "" });

//     try {
//       const res = await fetch("/api/contact", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           name: form.name.trim(),
//           email: form.email.trim(),
//           message: form.message.trim(),
//         }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data?.error || "Failed to send message");
//       }

//       setStatus({
//         type: "success",
//         message: "Message sent successfully!",
//       });

//       setForm({ name: "", email: "", message: "" });
//     } catch (error: unknown) {
//       setStatus({
//         type: "error",
//         message:
//           error instanceof Error
//             ? error.message
//             : "Something went wrong",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section className="w-full bg-white py-20 px-6 lg:px-16 mt-16">
//       <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

//         {/* LEFT SIDE */}
//         <motion.div
//           initial={{ opacity: 0, x: -40 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.5 }}
//         >
//           <h2 className="text-4xl font-bold text-[#02025f] mb-4">
//             Contact Us
//           </h2>

//           <p className="text-gray-600 mb-8">
//             Have questions or suggestions? Send us a message.
//           </p>

//           <div className="space-y-5 text-gray-700">
//             <div className="flex items-center gap-3">
//               <FiMapPin className="text-[#02025f]" />
//               <span>Abuja, Nigeria</span>
//             </div>

//             <div className="flex items-center gap-3">
//               <FiMail className="text-[#02025f]" />
//               <span>stagekonnectinfo@gmail.com</span>
//             </div>

//             <div className="flex items-center gap-3">
//               <FiPhone className="text-[#02025f]" />
//               <span>+234 810 801 8464</span>
//             </div>
//           </div>
//         </motion.div>

//         {/* RIGHT SIDE FORM */}
//         <motion.form
//           onSubmit={handleSubmit}
//           initial={{ opacity: 0, x: 40 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.5 }}
//           className="bg-white shadow-lg rounded-2xl p-8 space-y-5 text-gray-700"
//         >
//           <input
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             placeholder="Your Name"
//             className="w-full border p-3 rounded-xl text-gray-700"
//           />

//           <input
//             name="email"
//             type="email"
//             value={form.email}
//             onChange={handleChange}
//             placeholder="Your Email"
//             className="w-full border p-3 rounded-xl text-gray-700"
//           />

//           <textarea
//             name="message"
//             value={form.message}
//             onChange={handleChange}
//             placeholder="Your Message"
//             rows={5}
//             className="w-full border p-3 rounded-xl text-gray-700"
//           />

//           {status.message && (
//             <p
//               className={`text-sm ${
//                 status.type === "success"
//                   ? "text-green-600"
//                   : "text-red-600"
//               }`}
//             >
//               {status.message}
//             </p>
//           )}

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-[#02025f] text-white py-3 rounded-xl"
//           >
//             {loading ? "Sending..." : "Send Message"}
//           </button>
//         </motion.form>
//       </div>
//     </section>
//   );
// }


import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  console.log("====== CONTACT API HIT ======");

  try {
    // 1. Check env
    console.log("RESEND KEY EXISTS:", !!process.env.RESEND_API_KEY);
    console.log(
      "RESEND KEY PREFIX:",
      process.env.RESEND_API_KEY?.slice(0, 5)
    );

    // 2. Parse request
    const body = await req.json();
    console.log("REQUEST BODY:", body);

    const { name, email, message } = body;

    if (!name || !email || !message) {
      console.log("VALIDATION FAILED");
      return NextResponse.json(
        {
          success: false,
          error: "Missing fields",
        },
        { status: 400 }
      );
    }

    // 3. Init resend
    const resend = new Resend(process.env.RESEND_API_KEY);

    console.log("SENDING EMAIL...");

    // 4. Send email
    const result = await resend.emails.send({
      from: "Stage Konnect <onboarding@resend.dev>",
      to: "stagekonnectinfo@gmail.com",
      replyTo: email,
      subject: `New message from ${name}`,
      html: `
        <h2>New Contact Message</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b></p>
        <p>${message}</p>
      `,
    });

    // 5. Log raw resend response
    console.log("RAW RESEND RESPONSE:", result);

    if (result.error) {
      console.log("RESEND FAILED:", result.error);

      return NextResponse.json(
        {
          success: false,
          resendError: result.error,
        },
        { status: 500 }
      );
    }

    console.log("EMAIL SENT SUCCESSFULLY:", result.data);

    return NextResponse.json({
      success: true,
      resendData: result.data,
    });
  } catch (error) {
    console.error("API CRASH:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unknown server error",
      },
      { status: 500 }
    );
  }
}