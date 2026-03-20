import AboutSection from "@/src/components/About";
import Hero from "@/src/components/Hero";
import Footer from "@/src/components/Footer";
import Nav from "@/src/components/Nav";
import Contact from "@/src/components/Contact";
import Community from "@/src/components/Community";
import Events from "@/src/components/Events";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <Nav />
      <Hero />
      <AboutSection />
      <Community />
      <Events/>
      <Contact />
      <Footer/>
    </div>
  );
}
