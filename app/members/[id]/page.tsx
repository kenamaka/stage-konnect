// import Members from "@/src/components/Members";
// import Nav from "@/src/components/Nav";
// import Footer from "@/src/components/Footer";
// import { members } from "@/src/data/member";

// interface PageProps {
//   params: { userid: string };
// }

// const Page = ({ params }: PageProps) => {
//   if (!params?.userid) {
//     return <div>No userid param found</div>;
//   }

//   const user = members.find(
//     (u) => u.id.toLowerCase() === params.userid.toLowerCase(),
//   );

//   if (!user) {
//     return (
//       <div className="w-full h-screen flex items-center justify-center">
//         <h1 className="text-2xl font-bold text-gray-600">User Not Found</h1>
//       </div>
//     );
//   }

//   return (
//     <>
//       <Nav />
//       <Members user={user} />
//       <Footer />
//     </>
//   );
// };

// export default Page;

import Members from "@/src/components/Members";
import Nav from "@/src/components/Nav";
import Footer from "@/src/components/Footer";
import { supabase } from "@/lib/supabase";

interface PageProps {
  params: Promise<{ id: string }>;
}

const Page = async ({ params }: PageProps) => {
  const { id } = await params; // ✅ FIX HERE

  if (!id) {
    return <div>No userid param found</div>;
  }

  const { data: user, error } = await supabase
    .from("members")
    .select("*")
    .eq("id", id)
    // .single();

  if (error || !user) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold text-gray-600">User Not Found</h1>
      </div>
    );
  }

  return (
    <>
      <Nav />
      <Members user={user} />
      <Footer />
    </>
  );
};

export default Page;