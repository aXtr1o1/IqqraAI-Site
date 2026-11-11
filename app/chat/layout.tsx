import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IQQRA AI | Ask AI",
  description: "Internal AI Assistant powered by Gemini",
};

export default function ChatLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div data-theme="dark" className="h-screen w-screen overflow-hidden">
      {children}
    </div>
  );
}
