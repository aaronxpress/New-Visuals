import { useState } from "react";
import { CATS } from "../data";
import useDocumentTitle from "../lib/useDocumentTitle";
import Hero from "../components/home/Hero";
import Intro from "../components/home/Intro";
import Portfolio from "../components/home/Portfolio";
import ContactSection from "../components/home/ContactSection";

export default function Home() {
  useDocumentTitle();
  const [mood, setMood] = useState("weddings");
  const [service, setService] = useState(null);

  // Picking a discipline tints the hero and preselects it in the contact form.
  const pick = (id) => {
    setMood(id);
    setService(CATS.find((c) => c.id === id).t);
  };

  return (
    <>
      <Hero mood={mood} onPick={pick} />
      <Intro />
      <Portfolio onPick={pick} />
      <ContactSection service={service} />
    </>
  );
}
