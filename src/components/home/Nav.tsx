"use client";

import { useState } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { Link as ScrollLink } from "react-scroll";
import Link from 'next/link'

import { motion } from "framer-motion";
const Navbar = () => {
  const [nav, setNav] = useState(false);
  

  const toggleNav = () => setNav(!nav);
  const closeNav = () => setNav(false);

  const menuVariants = {
    open: { x: 0 },
    closed: { x: "-100%" },
  };

  const navItems = [
    { name: "Home", href: "/home" },
    { name: "About", href: "/about" },
    { name: "Events", href: "/event" }, // ✅ updated
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      <div className="max-w-[1300px] mx-auto flex justify-between items-center px-4 md:px-12 h-16">
        {/* Logo */}
        <div className="w-18 h-16 flex items-center cursor-pointer">
          <Link href="/home">
            <img
              alt="logo"
              src="/images/logo.png"
              className="w-full h-auto object-contain"
            />
          </Link>
        </div>

        {/* Desktop Nav */}
          

        {/* Desktop Nav */}
        <ul className="hidden md:flex flex-1 justify-end items-center gap-10 text-[15px] font-medium tracking-wide text-[#02025f]">
          {/* <ul className="hidden md:flex items-center gap-10 text-[15px] font-medium tracking-wide text-[#02025f]"> */}
            {navItems.map(({ name, href }) => (
              <li key={name} className="relative cursor-pointer group">
                <Link href={href}>
                  {name}
                </Link>
              

                {/* Modern hover underline */}
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#f66700] transition-all duration-300 group-hover:w-full"></span>
              </li>
            ))}
          <li>
            <Link href="/about">
              About
            </Link>
          </li>
          
          </ul>

         
         
        {/* Desktop Buttons */}

        <ul className="hidden md:flex gap-x-5 font-semibold text-sm items-center"></ul>

        {/* Mobile Toggle */}
        <div
          onClick={toggleNav}
          className="md:hidden flex items-center justify-center h-10 w-10 text-2xl cursor-pointer z-50 text-[#02025f]"
        >
          {nav ? <AiOutlineClose /> : <AiOutlineMenu />}
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={nav ? "open" : "closed"}
        variants={menuVariants}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed top-0 left-0 h-screen w-[75%] bg-white z-40 p-8 md:hidden shadow-lg"
      >
        <ul className="flex flex-col gap-8 text-lg font-semibold text-[#02025f] mt-8">
          {navItems.map(({ name, href }) => (
            <li key={name}>
              <Link
                href={href}
               
                onClick={closeNav}
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Backdrop */}
      {nav && (
        <motion.div
          onClick={closeNav}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-[#68687c] z-30 md:hidden"
        />
      )}
    </nav>
  );
};

export default Navbar;
