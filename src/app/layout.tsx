import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "XII RPL Kenangan",
  description: "Website Kenangan Resmi Kelas XII RPL - Mengabadikan Setiap Momen dan Kebersamaan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
