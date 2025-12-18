


-------------------------------------------
# ⚡ EV Recharge Bunk

An EV charging station discovery and booking web application built with **Next.js App Router**, **Firebase Authentication**, and **Leaflet Maps**.

This project allows users to:
- View EV charging stations on an interactive map
- Check charger type, price, and slot availability
- Log in securely using Firebase Authentication
- Book an EV charging slot and receive a unique booking ID

---

## 🚀 Tech Stack

- **Next.js 16 (App Router)**
- **React**
- **Tailwind CSS / DaisyUI**
- **Firebase Authentication**
- **Leaflet + React-Leaflet**
- **Framer Motion**
- **MongoDB (planned for future upgrade)**

---

## 📦 Installation & Setup

### 1. Clone the Repository
```bash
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


## Authentication Setup

Firebase Authentication is used for secure login and route protection.

Ensure your Firebase project is configured and environment variables are set.


## Map Features

Interactive EV station map using OpenStreetMap

Custom markers for charging stations

Marker click opens booking flow

Hard-coded station data (no database usage in current version)


## 📄 Booking Flow

User selects an EV station from the map

Station details are shown in a modal

Logged-in users are redirected to the booking page

Booking confirmation generates a unique booking ID

## Future Enhancements (Planned)

MongoDB integration for persistent bookings

Real-time slot availability

Payment gateway integration

Booking history for users

Admin dashboard for station management