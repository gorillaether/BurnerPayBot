import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
// import { AuthProvider } from "@/hooks/useAuth"; // ✅ REMOVED
import { Web3Provider } from "@/components/providers/Web3Provider"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DID - Decentralized Identity Platform",
  description: "Own your digital identity.",
  // ✅ ADDED: Add favicon links
  icons: {
    icon: '/icon.png', // Main favicon
    apple: '/apple-icon.png', // For Apple devices
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex flex-col min-h-screen`}>
        <Web3Provider> {/* This wrapper now provides all auth and web3 context */}
          {/* <AuthProvider> */} {/* ✅ REMOVED */}
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
          {/* </AuthProvider> */} {/* ✅ REMOVED */}
        </Web3Provider>
      </body>
    </html>
  );
}