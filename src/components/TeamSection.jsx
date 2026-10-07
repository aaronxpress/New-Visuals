import { TEAM } from "../data";
import { TEAM_PHOTOS } from "../assets";
import { Camera } from "../icons";
import Eyebrow from "./Eyebrow";

// "The team" on the About page. Names live in src/data.js, portraits in src/assets/team/.
export default function TeamSection() {
  return (
    <section className="swiss pb-20 md:pb-32">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="grid items-end gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <Eyebrow>The team</Eyebrow>
            <h2 className="mt-4 text-[clamp(2.4rem,6vw,5.5rem)] font-medium leading-[.98] tracking-[-0.045em]">
              The people behind the lens.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--mute)] md:col-span-4 md:col-start-9">
            A small, close team. The people you meet before your shoot are the ones who show up on
            the day.
          </p>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {TEAM.map((member, i) => {
            const photo = TEAM_PHOTOS[i];
            return (
              <li key={i} className={i % 3 === 1 ? "lg:mt-20" : undefined}>
                <div className="relative aspect-[4/5] overflow-hidden bg-[var(--panel)]">
                  {photo ? (
                    <img
                      src={photo}
                      alt={`Portrait of ${member.name}`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center text-[var(--mute)]">
                      <div className="flex flex-col items-center gap-3 text-center">
                        <Camera />
                        <span className="text-[11px]">Photo coming soon</span>
                      </div>
                    </div>
                  )}
                </div>
                <div
                  className="mt-5 flex items-baseline justify-between gap-4 border-t pt-4"
                  style={{ borderColor: "var(--line)" }}
                >
                  <h3 className="text-2xl font-medium tracking-tight">{member.name}</h3>
                  <span className="text-[11px] text-[var(--mute)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1 text-sm">{member.role}</p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--mute)]">
                  {member.bio}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
