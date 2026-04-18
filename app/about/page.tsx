"use client";

import { motion } from "framer-motion";
import AboutPage  from "@/src/components/AboutPage";
import Nav from "@/src/components/home/Nav";
import Footer from "@/src/components/home/Footer";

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
