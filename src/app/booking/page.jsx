"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const BookingPage = () => {
  // ----------------------------------------
  // 🔹 ALL HOOKS MUST BE CALLED FIRST
  // ----------------------------------------
  const { user, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  // ----------------------------------------
  // EXTRACT STATION DETAILS FROM URL
  // ----------------------------------------
  const stationName = searchParams.get("name");
  const chargerType = searchParams.get("charger");
  const price = searchParams.get("price");

  // ----------------------------------------
  // STATE: BOOKING ID
  // ----------------------------------------
  const [bookingId, setBookingId] = useState(null);

  // ----------------------------------------
  // AUTH GUARD (AFTER HOOKS — SAFE)
  // ----------------------------------------
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!user) {
    router.replace("/user/login");
    return null;
  }

  // ----------------------------------------
  // FUNCTION: GENERATE BOOKING ID
  // ----------------------------------------
  const generateBookingId = () => {
    const prefix = "EV";

    const location = stationName
      ?.split(" ")[0]
      .toUpperCase();

    const date = new Date();
    const datePart = date
      .toISOString()
      .slice(0, 10)
      .replace(/-/g, "");

    const random = Math.floor(1000 + Math.random() * 9000);

    return `${prefix}-${location}-${datePart}-${random}`;
  };

  // ----------------------------------------
  // CONFIRM BOOKING HANDLER
  // ----------------------------------------
  const handleConfirmBooking = () => {
    const id = generateBookingId();
    setBookingId(id);
  };

  // ----------------------------------------
  // SUCCESS SCREEN
  // ----------------------------------------
  if (bookingId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
        <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl space-y-4 text-center">

          <div className="text-4xl">🎉</div>

          <h1 className="text-2xl font-bold text-emerald-600">
            Booking Successful!
          </h1>

          <div className="space-y-1 text-sm text-slate-700">
            <div>
              <strong>Booking ID:</strong>
              <div className="font-mono text-emerald-700">
                {bookingId}
              </div>
            </div>

            <div><strong>Station:</strong> {stationName}</div>
            <div><strong>Charger:</strong> {chargerType}</div>
            <div><strong>Price:</strong> {price}</div>

            <div>
              <strong>Date:</strong> {new Date().toLocaleString()}
            </div>
          </div>

          <button
            className="mt-4 w-full rounded-md bg-emerald-500 py-2 text-white hover:bg-emerald-600 cursor-pointer"
            onClick={() => router.push("/stations")}
          >
            Go Back to Stations
          </button>
        </div>
      </div>
    );
  }

  // ----------------------------------------
  // CONFIRM BOOKING SCREEN
  // ----------------------------------------
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl space-y-4">

        <h1 className="text-2xl font-bold text-slate-800">
          Confirm Booking
        </h1>

        <div className="space-y-2 text-sm text-slate-600">
          <div><strong>Station:</strong> {stationName}</div>
          <div><strong>Charger:</strong> {chargerType}</div>
          <div><strong>Price:</strong> {price}</div>
        </div>

        <button
          className="mt-4 w-full rounded-md bg-emerald-500 py-2 text-white hover:bg-emerald-600 cursor-pointer"
          onClick={handleConfirmBooking}
        >
          Confirm Booking
        </button>

        <button
          className="w-full rounded-md border border-slate-300 py-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
          onClick={() => router.back()}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default BookingPage;
