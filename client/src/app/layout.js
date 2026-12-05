import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/utils/ScrollToTop";
import FloatingChat from "@/components/FloatingChat";
import { ToastContainer } from "react-toastify";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Prelaminated Boards in Chennai | Lamiwud by Balaji Dekors",
  description:
    "Discover Lamiwud prelaminated boards in woodgrain designs, solid colours and premium finishes for furniture and interiors. Contact Balaji Dekors in Chennai.",
  keywords: [
    // Primary SEO Keywords
    "Prelaminated Boards",
    "Prelaminated Board Manufacturer",
    "Prelaminated Board Suppliers",
    "Decorative Prelaminated Boards",
    "Prelaminated MDF Boards",
    "Prelaminated Particle Boards",
    "Decorative MDF Boards",
    "Prelaminated HMR Boards",
    "Premium Prelaminated Boards",
    "Prelaminated Boards Manufacturer in Chennai",

    // Secondary SEO Keywords
    "Prelaminated Board Designs",
    "Woodgrain Prelaminated Boards",
    "Solid Colour Prelaminated Boards",
    "Decorative Board Sheets",
    "Prelaminated Boards for Furniture",
    "Prelaminated Boards for Modular Kitchens",
    "Prelaminated Boards for Wardrobes",
    "MDF and Particle Boards",
    "Premium Decorative Board Finishes",
    "Prelaminated Board Suppliers in Tamil Nadu",
  ],
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/logo192.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="flex flex-col font-body">
        <ScrollToTop />
        <FloatingChat />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme="light"
        />
      </body>
    </html>
  );
}
