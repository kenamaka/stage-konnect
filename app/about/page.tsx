"use client";

import { motion } from "framer-motion";
import AboutPage  from "@/src/components/AboutPage";
import Nav from "@/src/components/Nav";
import Footer from "@/src/components/Footer";

export default function About() {
  return (
      <>
    <div className="overflow-x-hidden">
          
          <Nav />
          <AboutPage />
              <Footer />
              </div>
          
          
      </>);
}
