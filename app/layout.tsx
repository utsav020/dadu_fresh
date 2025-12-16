import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Eco-Mart",
  description: "Eco-Mart E-commerce Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
