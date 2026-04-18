import Members from "@/src/components/Members";
import Nav from "@/src/components/home/Nav";
import Footer from "@/src/components/home/Footer";
import { supabase } from "@/lib/supabase";

interface PageProps {
  params: Promise<{ id: string }>;
}

const Page = async ({ params }: PageProps) => {
  const { id } = await params; // ✅ FIX

  if (!id) {
    return <div>No userid param found</div>;
  }

  const { data, error } = await supabase
    .from("members")
    .select("*")
    .eq("id", id.toLowerCase());

  const user = data?.[0];

  if (error || !user) {
    console.log("ERROR:", error);
    console.log("DATA:", data);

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
