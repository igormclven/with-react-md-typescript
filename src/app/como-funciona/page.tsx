import { type Metadata } from "next";

import { HowItWorks } from "@/components/docs/how-it-works";

export const metadata: Metadata = {
  title: "Cómo funciona",
};

export default function HowItWorksPage() {
  return <HowItWorks />;
}
