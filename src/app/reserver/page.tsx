import type { Metadata } from "next";
import { ReserverView } from "./view";

export const metadata: Metadata = { title: "Réserver" };

export default function ReserverPage() {
  return <ReserverView />;
}
