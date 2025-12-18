"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  // 🔐 Auth state (UNCHANGED)
  const { user, loading, logout } = useAuth();
//bg-linear-to-r from-blue-950 via-slate-900/70 to-blue-950/90
  return (
    <div
      className="
        navbar w-full z-50
        h-16 px-4
        backdrop-blur-xl
        bg-linear-to-r from-blue-950 via-slate-900 to-blue-950/90
        border-b border-blue-400/20
        text-amber-50
      "
    >
      {/* LEFT: Logo + Hamburger */}
      <div className="navbar-start">
        <div
          role="button"
          className="btn btn-ghost btn-circle md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </div>

        <Link
          href="/"
          className="ml-2 text-xl md:text-2xl font-bold tracking-wide text-amber-50"
        >
          EV Charge
        </Link>
      </div>

      {/* CENTER: Desktop Menu */}
      <div className="navbar-center hidden md:flex">
        <ul className="menu menu-horizontal gap-6 text-base font-medium">
          <li>
            <Link className="hover:text-blue-300 transition-colors" href="/">
              Home
            </Link>
          </li>
          <li>
            <Link className="hover:text-blue-300 transition-colors" href="/stations">
              Stations
            </Link>
          </li>
          <li>
            <Link className="hover:text-blue-300 transition-colors" href="/contact">
              Contact
            </Link>
          </li>
        </ul>
      </div>

      {/* RIGHT: Auth Button (Desktop) */}
      <div className="navbar-end hidden md:flex">
        {!loading && (
          user ? (
            <button
              className="
                btn btn-outline
                border-blue-400 text-blue-300
                hover:bg-blue-500/20 hover:border-blue-300
              "
              onClick={async () => {
                await logout();
                router.push("/");
              }}
            >
              Logout
            </button>
          ) : (
            <button
              className="
                btn btn-outline
                border-blue-400 text-blue-300
                hover:bg-blue-500/20 hover:border-blue-300
              "
              onClick={() => router.push("/user/login")}
            >
              Login / Signup
            </button>
          )
        )}
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-16 left-0 w-full md:hidden z-40"
          >
            <ul
              className="
                menu
                bg-linear-to-b from-blue-950/90 to-slate-900/90
                backdrop-blur-xl
                text-white
                w-full
                flex flex-col items-center gap-4 py-4
              "
            >
              <li><Link href="/" onClick={() => setIsOpen(false)}>Home</Link></li>
              <li><Link href="/stations" onClick={() => setIsOpen(false)}>Stations</Link></li>
              <li><Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>

              {!loading && (
                user ? (
                  <li>
                    <button
                      className="btn btn-outline border-blue-400 text-blue-300"
                      onClick={async () => {
                        await logout();
                        router.push("/");
                        setIsOpen(false);
                      }}
                    >
                      Logout
                    </button>
                  </li>
                ) : (
                  <li>
                    <button
                      className="btn btn-outline border-blue-400 text-blue-300"
                      onClick={() => {
                        router.push("/user/login");
                        setIsOpen(false);
                      }}
                    >
                      Login / Signup
                    </button>
                  </li>
                )
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
