// "use client";
// import { useState } from "react";
// // import { Menu, X } from "lucide-react"; // hamburger + close icon
// import LanguageSwitcher from "./LanguageSwitcher";
// import { FaAlignJustify } from "react-icons/fa";
// import { FaRegWindowClose } from "react-icons/fa";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="bg-[#1F3D1E] text-white p-4 shadow sticky top-0 z-50">
//       <div className="container mx-auto flex justify-between items-center">
//         {/* Logo */}
//         <h1 className="text-xl font-bold text-[#A2873B]">
//           Al Maroof Recycle ♻️
//         </h1>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex space-x-6 items-center">
//           <li><a href="#about" className="hover:text-[#F1EBD3]">About</a></li>
//           <li><a href="#services" className="hover:text-[#F1EBD3]">Services</a></li>
//           <li><a href="#gallery" className="hover:text-[#F1EBD3]">Gallery</a></li>
//           <li><a href="#contact" className="hover:text-[#F1EBD3]">Contact</a></li>
//           <li><LanguageSwitcher /></li>
//         </ul>

//         {/* Mobile Hamburger */}
//         <button
//           className="md:hidden"
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           {isOpen ? <FaRegWindowClose  size={28} /> : <FaAlignJustify size={28} />}
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-[#1F3D1E] px-6 py-4 space-y-4">
//           <a href="#about" className="block hover:text-[#F1EBD3]">About</a>
//           <a href="#services" className="block hover:text-[#F1EBD3]">Services</a>
//           <a href="#gallery" className="block hover:text-[#F1EBD3]">Gallery</a>
//           <a href="#contact" className="block hover:text-[#F1EBD3]">Contact</a>
//           <LanguageSwitcher />
//         </div>
//       )}
//     </nav>
//   );
// }
"use client";
import { useState, useEffect } from "react";
import { FaAlignJustify } from "react-icons/fa";
import { FaRegWindowClose } from "react-icons/fa";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // detect scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 
      ${scrolled ? "bg-[#1F3D1E] py-2 shadow-lg" : "bg-[#1F3D1E] py-4"}`}
    >
      <div className="container mx-auto flex justify-between items-center px-4">
        {/* Logo */}
        <h1
          className={`font-bold transition-all duration-500 
          ${scrolled ? "text-lg" : "text-xl"} text-[#A2873B]`}
        >
          Al Maroof Recycle ♻️
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 items-center">
          <li><a href="#about" className="hover:text-[#F1EBD3] transition">About</a></li>
          <li><a href="#services" className="hover:text-[#F1EBD3] transition">Services</a></li>
          <li><a href="#gallery" className="hover:text-[#F1EBD3] transition">Gallery</a></li>
          <li><a href="#contact" className="hover:text-[#F1EBD3] transition">Contact</a></li>
          <li><LanguageSwitcher /></li>
        </ul>

        {/* Mobile Hamburger */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaRegWindowClose size={28} /> : <FaAlignJustify size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#1F3D1E] px-6 py-4 space-y-4 transition-all duration-500">
          <a href="#about" className="block hover:text-[#F1EBD3]">About</a>
          <a href="#services" className="block hover:text-[#F1EBD3]">Services</a>
          <a href="#gallery" className="block hover:text-[#F1EBD3]">Gallery</a>
          <a href="#contact" className="block hover:text-[#F1EBD3]">Contact</a>
          <LanguageSwitcher />
        </div>
      )}
    </nav>
  );
}
