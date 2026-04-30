import { Suspense } from "react";
import SearchContent from "@/src/components/SearchPage";
import Footer from "@/src/components/home/Footer";


export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <SearchContent />
    </Suspense>
  );
}
