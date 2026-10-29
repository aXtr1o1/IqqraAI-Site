import type { Metadata } from "next";
import { LoginPageClient } from "@/components/auth/LoginPageClient";

export const metadata: Metadata = {
  title: "Sign In | IQQRA AI – Facility Intelligence",
  description:
    "Sign in to your IQQRA AI operational intelligence workstation. Seamless access for facility directors, engineers, and SmartFM operators.",
};

export default function LoginPage() {
  return <LoginPageClient />;
}
