import type { Metadata } from "next";
import { PRODUCT_NAME, PRODUCT_TAGLINE } from "@/lib/branding";
import { LandingPage } from "@/components/landing-page";

export const metadata: Metadata = {
  title: `${PRODUCT_NAME} - Project Management and Code Backup`,
  description: PRODUCT_TAGLINE,
};

export default function LandingRoutePage() {
  return <LandingPage />;
}
