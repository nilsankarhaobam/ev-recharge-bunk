


-------------------------------------------
#  EV Recharge Bunk

An EV charging station discovery and booking web application built with **Next.js App Router**, **Firebase Authentication**, and **Leaflet Maps**.

This project allows users to:
- View EV charging stations on an interactive map
- Check charger type, price, and slot availability
- Log in securely using Firebase Authentication
- Book an EV charging slot and receive a unique booking ID

---

#  Tech Stack

- **Next.js 16 (App Router)**
- **React**
- **Tailwind CSS / DaisyUI**
- **Firebase Authentication**
- **Leaflet + React-Leaflet**
- **Framer Motion**
- **MongoDB (planned for future upgrade)**

---

#  Installation & Setup

# 1. Clone the Repository

git clone <your-repo-url>
cd ev-recharge-bunk

## 2️. Install Dependencies
npm install

## Libraries Used
React Icons
npm install react-icons

## Framer Motion
npm install framer-motion

## Leaflet & React-Leaflet
npm install leaflet react-leaflet

Add Leaflet CSS (Required)
Add this inside your global CSS file:
@import "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";

------------------------------------------------------------------------------
# Environment Variables Setup

Firebase Configuration (Environment Variables)

This project uses Firebase for authentication and database-related services.

# Step 1: Create Firebase Project

Go to  https://console.firebase.google.com

Create a new project

Enable Authentication

Sign-in method: Email / Password

(Optional) Enable Firestore if required

# Step 2: Create .env.local file
Create a .env.local file in the root of the project and add:

# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id

-------------------------------------------------------------------------
# Authentication Setup

Firebase Authentication is used for secure login and route protection.

Ensure your Firebase project is configured and environment variables are set.


# Map Features

Interactive EV station map using OpenStreetMap

Custom markers for charging stations

Marker click opens booking flow

Hard-coded station data (no database usage in current version)


#  Booking Flow

User selects an EV station from the map

Station details are shown in a modal

Logged-in users are redirected to the booking page

Booking confirmation generates a unique booking ID

# Future Enhancements (Planned)

MongoDB integration for persistent bookings

Real-time slot availability

Payment gateway integration

Booking history for users

Admin dashboard for station management