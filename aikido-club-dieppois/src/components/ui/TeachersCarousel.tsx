import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight } from "lucide-react";

import ScrollReveal from "../ui/ScrollReveal";
import { useTeachers } from "../../data/profs";

export default function TeachersCarousel() {
  const { t } = useTranslation();
  const teachers = useTeachers();

  const teachersTrackRef = useRef<HTMLDivElement>(null);
  const [activeTeacher, setActiveTeacher] = useState(0);

  // Navigation entre les professeurs
  const moveTeacher = (direction: -1 | 1) => {
    const track = teachersTrackRef.current;
    if (!track) return;

    const nextIndex = Math.max(
      0,
      Math.min(teachers.length - 1, activeTeacher + direction)
    );

    if (nextIndex === activeTeacher) return;

    const card = track.children[nextIndex] as HTMLElement | undefined;
    if (!card) return;

    setActiveTeacher(nextIndex);

    track.scrollTo({
      left: card.offsetLeft - track.offsetLeft,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative mt-14 lg:mt-20">
      {/* Carrousel */}
      <div
        ref={teachersTrackRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 pb-8 sm:gap-7 lg:gap-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {teachers.map((teacher, index) => (
          <ScrollReveal key={teacher.key} delay={0}>
            <article className="group relative w-[78vw] max-w-[340px] shrink-0 snap-start sm:w-[42vw] lg:w-[29vw] lg:max-w-[390px]">

              {/* Portrait en arche */}
              <div className="relative isolate aspect-[4/5] overflow-hidden rounded-t-[48%] rounded-b-2xl bg-neutral-900">
                <img
                  src={teacher.image}
                  alt={t(`teachers.people.${teacher.key}.imageAlt`)}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-110 group-hover:rotate-1 motion-reduce:transform-none"
                />

                {/* Voile sombre */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/25 to-neutral-950/5 transition-opacity duration-700 group-hover:opacity-90" />

                {/* Halo coloré */}
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[var(--color-accent)]/35 to-transparent opacity-0 transition-all duration-700 group-hover:opacity-100" />

                {/* Contour animé */}
                <div className="pointer-events-none absolute inset-3 rounded-t-[48%] rounded-b-xl border border-white/0 transition-all duration-700 group-hover:inset-5 group-hover:border-white/55" />

                {/* Informations */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  <p className="translate-y-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/65 opacity-80 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {t(`teachers.people.${teacher.key}.role`)}
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-white transition-transform duration-500 group-hover:-translate-y-1 sm:text-3xl">
                    {t(`teachers.people.${teacher.key}.name`)}
                  </h3>

                  <div className="mt-4 h-px w-10 origin-left bg-[var(--color-accent)] transition-all duration-700 group-hover:w-20" />

                  <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-neutral-200 transition-colors duration-500 group-hover:text-white sm:text-base">
                    {t(`teachers.people.${teacher.key}.description`)}
                  </p>
                </div>
              </div>

              {/* Position dans le carrousel */}
              <div className="mt-4 flex items-center justify-between px-1">
                <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(teachers.length).padStart(2, "0")}
                </span>

                <span className="h-px w-12 bg-neutral-700 transition-all duration-500 group-hover:w-20 group-hover:bg-[var(--color-accent)]" />
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>

      {/* Commandes de navigation */}
      <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between">
        <button
          type="button"
          aria-label="Professeur précédent"
          onClick={() => moveTeacher(-1)}
          disabled={activeTeacher === 0 || teachers.length === 0}
          className="pointer-events-auto -ml-2 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-neutral-950/90 text-white shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] disabled:scale-100 disabled:cursor-not-allowed disabled:opacity-30 sm:-ml-5 sm:h-14 sm:w-14"
        >
          <ArrowLeft size={22} />
        </button>

        <button
          type="button"
          aria-label="Professeur suivant"
          onClick={() => moveTeacher(1)}
          disabled={
            activeTeacher === teachers.length - 1 ||
            teachers.length === 0
          }
          className="pointer-events-auto -mr-2 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-neutral-950/90 text-white shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] disabled:scale-100 disabled:cursor-not-allowed disabled:opacity-30 sm:-mr-5 sm:h-14 sm:w-14"
        >
          <ArrowRight size={22} />
        </button>
      </div>
    </div>
  );
}
