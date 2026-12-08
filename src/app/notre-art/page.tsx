import type { Metadata } from "next";
import { NotreArtView } from "./view";

export const metadata: Metadata = { title: "Notre art" };

export default function NotreArtPage() {
  return <NotreArtView />;
}
