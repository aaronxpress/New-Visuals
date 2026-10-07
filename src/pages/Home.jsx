import { useState } from "react";
import useDocumentTitle from "../lib/useDocumentTitle";
import Hero from "../components/home/Hero";
import Intro from "../components/home/Intro";
import Portfolio from "../components/home/Portfolio";
import ContactSection from "../components/home/ContactSection";
import Reviews from "../components/Reviews";

export default function Home() {
  useDocumentTitle();
  const [mood, setMood] = useState("weddings");

  return (
    <>
      <Hero mood={mood} onMood={setMood} />
      <Intro />
      <Portfolio />
      <Reviews />
      <ContactSection />
    </>
  );
}
