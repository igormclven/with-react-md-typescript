import { type Metadata } from "next";

import { NotFoundContent } from "@/components/states";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return <NotFoundContent />;
}
