import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { certifications, education, profile, projects, type ProfileId } from '../data/portfolio';
import { useDesktop, useFinePointer } from '../hooks/useMedia';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';
import { SeriesMark } from './Poster';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } } };
const item = {
  hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
};

const stackCards = [
  { name: 'MongoDB', role: 'Database', icon: 'mongodb/47A248', position: 'left-[0%] top-[30%]', delay: 0 },
  { name: 'Express', role: 'Backend framework', icon: 'express/FFFFFF', position: 'right-[0%] top-[22%]', delay: 0.8 },
  { name: 'React', role: 'Frontend library', icon: 'react/61DAFB', position: 'left-[2%] bottom-[27%]', delay: 1.6 },
  { name: 'Node.js', role: 'JavaScript runtime', icon: 'nodedotjs/5FA04E', position: 'right-[0%] bottom-[30%]', delay: 2.4 },
];

export default function Hero({ onPlay, onResume, profileId }: { onPlay: () => void; onResume: () => void; profileId: ProfileId }) {
  const ref = useRef<HTMLElement>(null);
  const fine = useFinePointer();
  const desktop = useDesktop();
  const { scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const blackout = useTransform(scrollYProgress, [0.35, 1], [0, 1]);

  // pointer parallax (desktop)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const imgRotY = useTransform(px, [-1, 1], [-4, 4]);
  const imgRotX = useTransform(py, [-1, 1], [3, -3]);
  const imgShiftX = useTransform(px, [-1, 1], [-10, 10]);
  const glowX = useTransform(px, [-1, 1], ['-6%', '6%']);

  const meta = [
    education[0].period,
    'B.Tech CSE',
    `${projects.length} Projects`,
    `${certifications.length} Certifications`,
  ];

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden"
      onPointerMove={(e) => {
        if (!fine) return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      {/* atmosphere */}
      <motion.div aria-hidden className="absolute inset-0" style={{ x: glowX }}>
        <div className="absolute right-[-10%] top-[-10%] h-[90vh] w-[80vw] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.38),rgba(37,99,235,0.08)_55%,transparent)] blur-2xl lg:right-[-4%] lg:w-[60vw]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(90,20,120,0.25),transparent)] blur-2xl" />
      </motion.div>
      <Particles className="z-[1]" />
      <div aria-hidden="true" className="hero-code-field">
        <div className="hero-code-column hero-code-column-one">
          <div className="hero-code-scroll">{[0, 1, 2, 3, 4, 5].map((copy) => <pre key={copy}>{`const create = () => {\n  ideas.map(build);\n  return innovation;\n};\n\nasync function deploy() {\n  await code.connect();\n  return future.build();\n}\n\n<Developer />\n{ creativity: true }\n`}</pre>)}</div>
        </div>
        <div className="hero-code-column hero-code-column-two">
          <div className="hero-code-scroll">{[0, 1, 2, 3, 4, 5].map((copy) => <pre key={copy}>{`import { ideas } from 'mind';\n\nconst stack = {\n  frontend: 'React',\n  backend: 'Node.js',\n  cloud: 'AWS',\n};\n\nwhile (learning) {\n  create();\n  improve();\n}\n\nexport default build;\n`}</pre>)}</div>
        </div>
      </div>
      <div aria-hidden className="absolute inset-0 z-[1] overflow-hidden">
        <span className="light-streak left-[40%] top-[22%] w-[50vw]" style={{ animationDelay: '1.2s' }} />
        <span className="light-streak left-[30%] top-[64%] w-[40vw]" style={{ animationDelay: '3.6s' }} />
        <span className="light-streak left-[55%] top-[44%] w-[30vw]" style={{ animationDelay: '5.2s' }} />
      </div>

      {/* portrait */}
      <motion.div
        className="hero-visual absolute inset-x-0 top-0 z-[2] flex items-end justify-center lg:bottom-0 lg:left-auto lg:right-[3vw] lg:top-20 lg:h-auto lg:w-[54vw] xl:right-[6vw] xl:w-[48vw]"
        style={desktop ? { y: imgY, scale: imgScale, opacity: fade } : undefined}
      >
        <motion.div
          className="relative h-full w-full lg:h-[86vh]"
          style={{ rotateY: imgRotY, rotateX: imgRotX, x: imgShiftX, transformPerspective: 1200 }}
          initial={{ clipPath: 'inset(100% -30% -10% -30%)', opacity: 0 }}
          animate={{ clipPath: 'inset(-30% -30% -10% -30%)', opacity: 1 }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.1 }}
        >
          <img
            src={profile.portrait.src}
            srcSet={profile.portrait.srcSet}
            sizes="(max-width: 1024px) 100vw, 54vw"
            alt={profile.portrait.alt}

            className="hero-portrait absolute bottom-0 left-1/2 h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
          />
          {/* crimson rim light on the image edge */}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_30%,rgba(96,165,250,0.16),transparent_70%)] mix-blend-screen" />

          {stackCards.map((card) => (
            <div key={card.name} className={`hero-stack-card glass absolute hidden items-center gap-3 rounded-xl px-4 py-3 lg:flex ${card.position}`} style={{ animationDelay: `${card.delay}s` }}>
              <img src={`https://cdn.simpleicons.org/${card.icon}`} alt="" className="h-8 w-8 shrink-0" loading="lazy" />
              <div>
                <p className="text-sm font-semibold text-bone">{card.name}</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.15em] text-mist">{card.role}</p>
              </div>
            </div>
          ))}

        </motion.div>
      </motion.div>

      {/* readability gradients */}
      <div aria-hidden className="absolute inset-0 z-[3] hidden bg-[linear-gradient(90deg,var(--color-ink)_0%,rgba(7,7,10,0.7)_32%,transparent_58%)] lg:block" />

      {/* copy */}
      <motion.div
        className="hero-copy gutter relative z-[4] flex flex-col pb-20 lg:min-h-[100svh] lg:max-w-[52vw] lg:justify-center lg:pb-0 lg:pt-24"
        style={desktop ? { y: textY, opacity: fade } : undefined}
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item} className="mb-3 text-lg">
          <SeriesMark />
        </motion.div>
        <motion.h1 variants={item} className="hero-title font-display leading-[0.82] tracking-[0.02em] text-bone">
          <span className="shimmer-text">{profile.firstName}</span>
        </motion.h1>
        <motion.p variants={item} className="mt-1 font-sans text-sm font-bold tracking-[0.62em] text-crimson-2 sm:text-base">
          {profile.seriesTag}
        </motion.p>

        <motion.div variants={item} className="hero-meta mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-medium text-mist">
          <span className="rounded border border-white/25 px-1.5 py-px text-[10px] font-bold tracking-wider text-bone">MERN</span>
          {meta.map((m, i) => (
            <span key={m} className="flex items-center gap-3">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-smoke" />}
              {m}
            </span>
          ))}
        </motion.div>

        <motion.p variants={item} className="hero-tagline mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-bone/90 sm:text-xs sm:tracking-[0.34em]">
          {profile.tagline.join(' • ')}
        </motion.p>

        <motion.p variants={item} className="hero-intro mt-4 max-w-xl text-[15px] leading-relaxed text-bone/80 sm:text-base">
          {profile.intro}
        </motion.p>

        <motion.div variants={item} className="hero-actions mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 lg:mt-8 lg:justify-start">
          <Magnetic className="sm:flex-none">
            <button
              type="button"
              data-cursor="play"
              onClick={onPlay}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-bone px-4 py-3 text-sm font-bold text-ink transition hover:bg-white sm:w-auto sm:gap-3 sm:px-8 sm:text-[15px]"
            >
              <span className="text-lg">▶</span> Play Intro
            </button>
          </Magnetic>
          <Magnetic className="sm:flex-none">
            {profileId === 'recruiter' ? (
              <button type="button" onClick={onResume} className="glass flex min-h-12 w-full items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-semibold text-bone transition hover:bg-white/15 sm:w-auto sm:gap-3 sm:px-8 sm:text-[15px]">
                <span className="text-lg">⤓</span> View Resume
              </button>
            ) : (
              <button
                type="button"
                onClick={() => scrollTo('#originals')}
                className="glass flex min-h-12 w-full items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-semibold text-bone transition hover:bg-white/15 sm:w-auto sm:gap-3 sm:px-8 sm:text-[15px]"
              >
                <span className="text-xl leading-none">＋</span> My Work
              </button>
            )}
          </Magnetic>
          <button
            type="button"
            onClick={() => scrollTo('#about')}
            aria-label="More info"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-lg text-bone transition hover:border-bone hover:bg-white/10"
          >
            ⓘ
          </button>
        </motion.div>
      </motion.div>

      {desktop && <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-[5] bg-ink" style={{ opacity: blackout }} />}
    </section>
  );
}

