'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';

// Kept shallow (apex no higher than ~47% of frame height) so the sky above stays clear for the headline.
const PEAKS_PATH =
  'M0,690 L90,600 L180,640 L260,540 L340,600 L430,500 L520,580 L600,530 L700,480 L800,560 L890,510 L980,600 L1080,530 L1180,600 L1280,540 L1360,610 L1440,580 L1440,690 Z';

function buildTreelinePath(): string {
  const width = 1440;
  const step = 36;
  const baseY = 900;
  const points: string[] = [`M0,${baseY}`];
  let toggle = 0;
  for (let x = 0; x <= width; x += step) {
    const y = toggle % 2 === 0 ? 820 : 858;
    points.push(`L${x},${y}`);
    toggle++;
  }
  points.push(`L${width},${baseY}`, `L0,${baseY}`, 'Z');
  return points.join(' ');
}

const TREE_PATH = buildTreelinePath();

export default function MountainHero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });

  const skyY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const peaksY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const lakeAndTreesY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const mistY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '55%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={heroRef} className="relative h-screen w-full overflow-hidden">
      {/* Sky */}
      <motion.div
        style={{ y: skyY }}
        className="animate-sky-drift absolute inset-0"
        aria-hidden
      >
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, #5B4B7A 0%, #C98FB0 55%, #F2A65A 100%)',
          }}
        />
      </motion.div>

      {/* Peaks, lake, treeline */}
      <motion.svg
        style={{ y: peaksY }}
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="peak-shade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#EDEFF2" />
            <stop offset="58%" stopColor="#EDEFF2" />
            <stop offset="100%" stopColor="#9FB4C7" />
          </linearGradient>
        </defs>
        <path d={PEAKS_PATH} fill="url(#peak-shade)" />
      </motion.svg>

      <motion.svg
        style={{ y: lakeAndTreesY }}
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden
      >
        <rect x="0" y="680" width="1440" height="220" fill="#3E7C8A" />
        <path d={TREE_PATH} fill="#243830" />
      </motion.svg>

      {/* Lake shimmer */}
      <motion.div
        style={{ y: lakeAndTreesY }}
        className="pointer-events-none absolute inset-x-0 overflow-hidden"
        aria-hidden
      >
        <div className="absolute inset-x-0" style={{ top: '73%', height: '18%' }}>
          <div className="relative h-full w-full overflow-hidden">
            <div
              className="animate-lake-shimmer absolute h-[220%] w-[60%] opacity-[0.12]"
              style={{
                background: 'linear-gradient(90deg, transparent, #EDEFF2, transparent)',
              }}
            />
          </div>
        </div>
      </motion.div>

      {/* Mist */}
      <motion.div style={{ y: mistY }} className="pointer-events-none absolute inset-x-0" aria-hidden>
        <div
          className="animate-mist-drift absolute inset-x-0 blur-md"
          style={{
            top: '84%',
            height: '13%',
            background: 'linear-gradient(to bottom, transparent, rgba(237,239,242,0.22), transparent)',
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex h-full w-full items-start justify-start pt-[16vh] sm:pt-[20vh]"
      >
        <div className="mx-auto w-full max-w-3xl px-8">
          <div className="relative max-w-xl">
            <div
              className="animate-glow-pulse absolute -left-10 -top-16 h-72 w-72 rounded-full blur-3xl"
              style={{ background: 'radial-gradient(circle, #F2A65A 0%, transparent 70%)' }}
              aria-hidden
            />
            <h1 className="relative font-display text-4xl font-medium leading-[1.15] tracking-tight text-glacier sm:text-5xl">
              Write like you.
              <br />
              Backed by what&rsquo;s worked before.
            </h1>
            <p className="relative mt-5 max-w-md font-body text-base font-normal leading-relaxed text-glacier/80">
              A personal writing tool for LinkedIn and Instagram — voice-matched drafts, Reel scripts, and
              real post analytics, without the monthly fee.
            </p>
            <Link
              href="/write"
              className="group relative mt-10 inline-flex items-center gap-2 font-display text-lg text-glacier"
              style={{ textShadow: '0 2px 14px rgba(11, 20, 32, 0.55)' }}
            >
              <span className="border-b border-dawn pb-0.5 transition-colors">Enter the tool</span>
              <span className="text-dawn transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
