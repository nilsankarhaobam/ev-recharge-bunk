import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "EV Recharge Bunk",
  description: "EV Recharge Bunk",
};

export default async function RootLayout({ children }) {


  return (
    <html lang="en" data-theme="light">
      <head>
        <link 
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        />
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />

            {/* MAIN CONTENT */}
            <main className="flex-1">
              {children}
            </main>

            <Footer />
          </div>
        </AuthProvider>
      </body>
      
    </html>
  );
}
