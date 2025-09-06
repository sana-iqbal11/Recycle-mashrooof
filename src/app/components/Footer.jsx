// components/Footer.jsx
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1F3D1E] text-white py-10">
      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
        
        {/* Logo + About */}
        <div>
          <h2 className="text-2xl font-bold text-[#A2873B]">Al Maroof Recycle</h2>
          <p className="mt-3 text-gray-300">
            We specialize in recycling plastic bottles and promoting a greener,
            cleaner future in Abu Dhabi.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-[#A2873B] mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#hero" className="hover:text-[#A2873B]">Home</a></li>
            <li><a href="#about" className="hover:text-[#A2873B]">About</a></li>
            <li><a href="#services" className="hover:text-[#A2873B]">Services</a></li>
            <li><a href="#gallery" className="hover:text-[#A2873B]">Gallery</a></li>
            <li><a href="#contact" className="hover:text-[#A2873B]">Contact</a></li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-xl font-semibold text-[#A2873B] mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-[#A2873B] rounded-full hover:bg-white hover:text-[#1F3D1E]">
              <FaFacebookF />
            </a>
            <a href="#" className="p-2 bg-[#A2873B] rounded-full hover:bg-white hover:text-[#1F3D1E]">
              <FaInstagram />
            </a>
            <a href="#" className="p-2 bg-[#A2873B] rounded-full hover:bg-white hover:text-[#1F3D1E]">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center text-gray-400 mt-8 border-t border-gray-600 pt-4">
        © {new Date().getFullYear()} Al Maroof Recycle. All rights reserved.
      </div>
    </footer>
  );
}
