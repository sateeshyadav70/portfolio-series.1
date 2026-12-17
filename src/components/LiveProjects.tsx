import { useRef } from 'react';
import { motion } from 'framer-motion';
import { EASE, RevealText } from './fx';
import { RailButtons } from './Rail';

const projects = [
  { name: 'YojanaWatch', url: 'https://yojanawatch.netlify.app/', category: 'Civic technology', image: '/assets/live-projects/yojanawatch.png', imageClass: 'object-top' },
  { name: 'LawAdalat', url: 'https://lawdalat.com/', category: 'Legal platform', image: '/assets/live-projects/lawadalat.png', imageClass: 'object-center' },
  { name: 'Appwars Technologies', url: 'https://appwarstechnologies.com/', category: 'Technology & training', image: '/assets/live-projects/appwars.png', imageClass: 'object-top' },
  { name: 'Kartsho', url: 'https://kartsho.com/', category: 'Technology solutions', image: '/assets/live-projects/kartsho.png', imageClass: 'object-center' },
];

export default function LiveProjects() {
  const rail = useRef<HTMLDivElement>(null);

  return (
    <section aria-label="Streaming Live Projects" className="relative z-10 pb-12 sm:pb-16">
      <div className="gutter mb-4 flex items-end justify-between">
        <RevealText as="h2" text="Streaming Live Projects" className="font-sans text-lg font-semibold tracking-tight text-bone sm:text-2xl" />
        <span className="hidden text-xs text-smoke sm:block">Explore the live sites ↗</span>
      </div>
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-3 overflow-x-auto pb-6 pt-3 sm:gap-4">
          {projects.map((project, index) => (
            <motion.article
              key={project.name}
              className="group relative aspect-[16/11] w-[78vw] shrink-0 snap-start overflow-hidden rounded-lg bg-ink-2 ring-1 ring-white/10 transition duration-500 hover:ring-crimson-2/60 hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)] sm:w-[44vw] md:w-[32vw] lg:w-[24vw]"
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: EASE }}
            >
              <img src={project.image} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105 ${project.imageClass}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-ink/10" />
              <span className="absolute left-4 top-4 rounded border border-white/30 bg-black/50 px-2 py-1 text-[10px] font-bold tracking-[0.2em] text-bone backdrop-blur">LIVE</span>
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.24em] text-crimson-2">{project.category}</p>
                <h3 className="font-display text-3xl leading-none tracking-wide text-bone sm:text-4xl">{project.name}</h3>
                <a href={project.url} target="_blank" rel="noopener noreferrer" data-cursor="link" aria-label={`Play Now: visit ${project.name} (opens in a new tab)`} className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-md bg-bone px-4 text-xs font-bold text-ink transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson-2"><span aria-hidden="true">▶</span> Play Now</a>
              </div>
            </motion.article>
          ))}
        </div>
        <RailButtons rail={rail} />
      </div>
    </section>
  );
}
