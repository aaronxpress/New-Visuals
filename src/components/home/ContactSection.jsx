import { CONTACT_BG } from "../../assets";
import ContactForm from "../ContactForm";
import Eyebrow from "../Eyebrow";

export default function ContactSection({ service }) {
  return (
    <section
      id="contact"
      className="swiss relative py-20 md:py-32"
      style={{
        backgroundImage: `url(${CONTACT_BG})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative mx-auto max-w-[1500px] px-6 text-white md:px-10">
        <Eyebrow>Contact</Eyebrow>
        <h2 className="mt-4 text-[clamp(2.2rem,5.2vw,4.8rem)] font-medium leading-[.98] tracking-[-0.045em]">
          Let's talk.
        </h2>
      </div>
      <div className="relative mx-auto mt-10 max-w-[1000px] px-4 md:mt-14 md:px-10">
        <ContactForm service={service} />
      </div>
    </section>
  );
}
