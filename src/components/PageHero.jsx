import Eyebrow from "./Eyebrow";

// Photo banner at the top of inner pages (About, Contact).
export default function PageHero({ eyebrow, title, intro, image, position = "center" }) {
  return (
    <section className="swiss relative flex min-h-[62svh] items-end overflow-hidden bg-[#1c1610] pb-14 pt-36 text-white md:min-h-[72svh] md:pb-20">
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black/65" />
      <div className="relative mx-auto w-full max-w-[1500px] px-6 md:px-10">
        <Eyebrow className="up">{eyebrow}</Eyebrow>
        <h1
          className="up mt-4 text-[clamp(3.2rem,9vw,8rem)] font-medium leading-[.95] tracking-[-0.045em]"
          style={{ animationDelay: ".1s" }}
        >
          {title}
        </h1>
        {intro && (
          <p
            className="up mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
            style={{ animationDelay: ".2s" }}
          >
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
