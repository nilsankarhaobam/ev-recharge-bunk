"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

// 🔐 Firebase login utility
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/database/firebase";

const Login = () => {
  const router = useRouter();

  // 🧠 Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ⚠️ UI feedback state
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  /**
   * 🔐 Handle login submission
   * - Sign in user via Firebase Auth
   * - Firebase restores / creates session
   * - AuthContext updates automatically
   */
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // 🛑 Basic validation
    if (!email || !password) {
      return setError("Email and password are required");
    }

    try {
      setLoading(true);

      // ✅ Firebase sign-in
      await signInWithEmailAndPassword(auth, email, password);

      // 🚀 Redirect after successful login
      router.push("/");

    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center
      bg-linear-to-br from-slate-900 via-purple-900 to-orange-900/60
      px-4"
    >
      {/* 🧊 MAIN CARD */}
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="card w-full max-w-4xl
          bg-linear-to-br from-blue-500/20 to-orange-400/20
          backdrop-blur-xl border border-white/20
          shadow-2xl"
      >
        {/* 📐 TWO COLUMN LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* 🔐 LEFT: LOGIN FORM */}
          <div
           
            className="card-body space-y-4 flex flex-col justify-center"
          >
            <h2 className="text-3xl font-bold text-center text-white">
              Welcome Back 👋
            </h2>

            <p className="text-center text-sm text-white/70">
              Sign in to manage your EV charging sessions effortlessly.
            </p>

            {/* ⚠️ Error message */}
            {error && (
              <p className="text-red-300 text-sm text-center">{error}</p>
            )}

            {/* 🧾 Login Form */}
            <form onSubmit={handleLogin} className="space-y-3">
              <input
                type="email"
                placeholder="Email Address"
                className="input input-bordered w-full bg-white/80"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                type="password"
                placeholder="Password"
                className="input input-bordered w-full bg-white/80"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              {/* 🚀 Submit button */}
              <button
                type="submit"
                className="btn btn-primary btn-block mt-2"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="text-center text-sm text-white/70">
              Not have an account?{" "}
              <Link
                href="/user/signup"
                className="text-blue-300 hover:underline"
              >
                Create one
              </Link>
            </p>
          </div>

          {/* 🎨 RIGHT: BRANDING PANEL */}
          <div
            className="card-body grid place-items-center
            text-center
            border-t md:border-t-0 md:border-l
            border-white/20"
          >
            <motion.div
             initial={{ x: 90, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            className="space-y-4">
              <div className="relative w-72 h-48 mx-auto">
                <Image
                  src="/ev-banner.png"
                  alt="EV Charging"
                  fill
                  className="object-contain rounded-xl"
                  priority
                />
              </div>

              <h3 className="text-xl font-semibold text-white">
                Powering the Future ⚡
              </h3>

              <p className="text-sm text-white/70 max-w-xs mx-auto">
                Fast, reliable & eco-friendly EV charging —
                all in one place.
              </p>
            </motion.div>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default Login;
