import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SolEdge | Pro Trading Analytics",
  description: "Advanced analytics for Solana traders",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} h-screen overflow-hidden bg-[#050508] text-gray-100`}>
        <main className="h-full w-full">
          {children}
        </main>
      </body>
    </html>
  );
}
