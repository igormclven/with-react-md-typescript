import { type Metadata } from "next";

import { RouteOnePage } from "@/components/route-one-page";

export const metadata: Metadata = {
  title: "Ruta 1",
};

export default function Page() {
  return <RouteOnePage />;
}
