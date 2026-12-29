import type { Metadata } from "next";
import { SellForm } from "@/components/sell-form";

export const metadata: Metadata = {
  title: "Sell an item",
  description: "Create a student marketplace listing on CampusMart.",
};

export default function SellPage() {
  return <SellForm />;
}
