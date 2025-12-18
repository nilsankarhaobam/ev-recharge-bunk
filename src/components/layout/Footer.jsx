"use client";

import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="w-full bg-[#0b1120] text-gray-300 pt-16 pb-10 px-6 mt-0 border-t border-white/10">
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            <span className="text-amber-50">EV Charge</span>
          </h2>
          <p className="mt-3 text-gray-400 text-sm">
            Smart, fast and reliable EV charging solutions for modern drivers.
          </p>

          <div className="flex items-center gap-4 mt-4 text-xl">
            <FaFacebookF className="hover:text-blue-400 cursor-pointer transition" />
            <FaInstagram className="hover:text-pink-400 cursor-pointer transition" />
            <FaXTwitter className="hover:text-gray-200 cursor-pointer transition" />
            <FaLinkedinIn className="hover:text-blue-600 cursor-pointer transition" />
            <FaYoutube className="hover:text-red-500 cursor-pointer transition" />
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-3">Company</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-blue-400 cursor-pointer transition">About Us</li>
            <li className="hover:text-blue-400 cursor-pointer transition">Careers</li>
            <li className="hover:text-blue-400 cursor-pointer transition">Press</li>
            <li className="hover:text-blue-400 cursor-pointer transition">News & Updates</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-3">Services</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-blue-400 cursor-pointer transition">Find Charging Stations</li>
            <li className="hover:text-blue-400 cursor-pointer transition">EV Owner Support</li>
            <li className="hover:text-blue-400 cursor-pointer transition">Mobile App</li>
            <li className="hover:text-blue-400 cursor-pointer transition">Host a Charger</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-3">Support</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-blue-400 cursor-pointer transition">Help Center</li>
            <li className="hover:text-blue-400 cursor-pointer transition">FAQs</li>
            <li className="hover:text-blue-400 cursor-pointer transition">Privacy Policy</li>
            <li className="hover:text-blue-400 cursor-pointer transition">Terms & Conditions</li>
          </ul>
        </div>

      </div>

      {/* Bottom Note */}
      <div className="text-center text-gray-500 text-sm mt-12 border-t border-white/10 pt-6">
        © {new Date().getFullYear()} EV Charge. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;
