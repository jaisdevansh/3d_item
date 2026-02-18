import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google"; // Import Playfair Display
import "./globals.css";
import SmoothScroll from "@/components/ui/smooth-scroll";
import CustomCursor from "@/components/ui/custom-cursor";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Preloader from "@/components/ui/preloader";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// Ensure Playfair Display is actually initialized if it wasn't before
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "3d_item | Custom 3D Miniature Statues",
  description: "Turn your memories into hyper-realistic 3D statues. The ultimate luxury gift.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="lenis">
      <body className={`${inter.variable} ${playfair.variable} bg-background text-foreground antialiased overflow-x-hidden`}>
        <Preloader />
        <SmoothScroll>

          <Navbar />
          <main className="relative min-h-screen w-full">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
