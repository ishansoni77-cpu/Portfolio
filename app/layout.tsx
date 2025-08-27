import type { Metadata } from "next";
import { Manrope } from 'next/font/google';

import "./globals.css";

const manRope = Manrope({
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: "Shantanu S. | Portfolio",
  description: "Hi there! I'm frontend developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manRope.className} ${manRope.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
