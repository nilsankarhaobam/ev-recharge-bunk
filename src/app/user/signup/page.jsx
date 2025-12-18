"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

// 🔐 Firebase signup utilities
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "@/database/firebase";

const Signup = () => {
  const router = useRouter();

  // 🧠 Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // ⚠️ UI feedback state
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Signup success state
  const [success, setSuccess] = useState(false);

  /**
   * 🔐 Handle signup
   * - Create Firebase user
   * - Session is auto-created
   * - Do NOT redirect immediately
   */
  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    // 🛑 Basic validation
    if (!name || !email || !password || !confirmPassword) {
      return setError("All fields are required");
    }

    if (password !== confirmPassword) {
      return setError("Passwords do not match");
    }

    try {
      setLoading(true);

      // ✅ Create user (auto-login)
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // 🧾 Set display name
      await updateProfile(userCredential.user, {
        displayName: name,
      });

      // 🎉 Mark signup as successful
      setSuccess(true);

    } catch (err) {
      setError(err.message);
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
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="card w-full max-w-4xl
          bg-linear-to-br from-blue-500/20 to-orange-400/20
          backdrop-blur-xl border border-white/20
          shadow-2xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* 🔐 LEFT: SIGNUP / SUCCESS */}
          <div className="card-body space-y-4 flex flex-col justify-center">

            {/* ✅ SUCCESS STATE UI */}
            {success ? (
              <>
                <h2 className="text-3xl font-bold text-center text-white">
                  Account Created 🎉
                </h2>

                <p className="text-center text-sm text-white/70">
                  Your account has been created successfully.
                </p>

                <button
                  className="btn btn-primary btn-block mt-4"
                  onClick={() => router.push("/")}
                >
                  Proceed
                </button>
              </>
            ) : (
              <>
                {/* 📝 SIGNUP FORM */}
                <h2 className="text-3xl font-bold text-center text-white">
                  Create Account
                </h2>

                <p className="text-center text-sm text-white/70">
                  Join us and manage your EV charging seamlessly.
                </p>

                {/* ⚠️ Error message */}
                {error && (
                  <p className="text-red-300 text-sm text-center">{error}</p>
                )}

                <form onSubmit={handleSignup} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="input input-bordered w-full bg-white/80"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />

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

                  <input
                    type="password"
                    placeholder="Confirm Password"
                    className="input input-bordered w-full bg-white/80"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />

                  <button
                    type="submit"
                    className="btn btn-primary btn-block mt-3"
                    disabled={loading}
                  >
                    {loading ? "Creating Account..." : "Create Account"}
                  </button>
                </form>

                <p className="text-center text-sm text-white/70">
                  Already have an account?{" "}
                  <Link
                    href="/user/login"
                    className="text-blue-300 hover:underline"
                  >
                    Login
                  </Link>
                </p>
              </>
            )}
          </div>

          {/* 🎨 RIGHT: BRANDING */}
          <motion.div
          initial={{ x: 90, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            className="card-body grid place-items-center
            text-center
            border-t md:border-t-0 md:border-l
            border-white/20"
          >
            <div className="space-y-4">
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
                Smart, fast & eco-friendly EV charging solutions —
                built for the road ahead.
              </p>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
