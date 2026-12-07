import type { Metadata } from "next";
import Landing from "@/components/landing/Landing";
import "./landing.css";

export const metadata: Metadata = {
  title: { absolute: "SRT Cuts — Herriman barber · Book a cut" },
  description:
    "Licensed barber from Herriman, Utah. Tapers, fades, mullets and scissor work at Savant Barbershop, South Jordan. Book online, follow @srt_cuts on Instagram and TikTok.",
};

export default function Home() {
  return <Landing />;
}
