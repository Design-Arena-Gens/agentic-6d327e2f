import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marketplace Messenger",
  description: "Respond to Facebook Marketplace customers quickly with tailored replies"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-slate-50">
      <body className="min-h-full text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
