import Members from "@/src/components/Members";
import Nav from "@/src/components/home/Nav";
import Footer from "@/src/components/home/Footer";
import { supabase } from "@/lib/supabase";
import MemberPosts from "@/src/components/MembersPost";
interface PageProps {
  params: Promise<{ id: string }>;
}

const Page = async ({ params }: PageProps) => {
  const { id } = await params;

  if (!id) {
    return <div>No userid param found</div>;
  }

  // Fetch member
  const { data: memberData, error: memberError } = await supabase
    .from("members")
    .select("*")
    .eq("id", id.toLowerCase())
    .single();

  // Fetch blogs by this member
  const { data: blogs, error: blogsError } = await supabase
    .from("blogs")
    .select("*")
    .eq("member_id", id.toLowerCase())
    .order("created_at", { ascending: false });

  if (memberError || !memberData) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold text-gray-600">
          User Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className="bg-gray-50">
      <Nav />
      <Members user={memberData} />
      <MemberPosts user={memberData} blogs={blogs || []} />
      <Footer />
    </div>
  );
};

export default Page;