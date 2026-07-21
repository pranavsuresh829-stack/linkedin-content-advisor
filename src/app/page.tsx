import Link from 'next/link';
import MountainHero from '@/components/MountainHero';
import CairnMascot from '@/components/CairnMascot';

const CAPABILITIES = [
  {
    title: 'Write in your voice',
    body: 'LinkedIn posts, Instagram captions, and Reel scripts with a shot list — all trained on the style of your own past writing, not a generic template.',
  },
  {
    title: 'See what actually worked',
    body: 'Import your LinkedIn analytics export and get real engagement patterns — not vibes.',
  },
  {
    title: 'No monthly fee',
    body: 'Runs on a free Gemini API key — no credit card. Your data stays local. Cancel nothing, because there was never anything to cancel.',
  },
];

export default function LandingPage() {
  return (
    <div className="bg-glacier">
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center gap-2 px-8 py-6">
          <CairnMascot className="h-9 w-auto" />
          <span className="font-display text-base font-medium text-glacier">Cairn</span>
        </div>
        <MountainHero />
      </div>

      <section className="mx-auto max-w-4xl px-8 py-28">
        <h2 className="font-display text-3xl font-medium tracking-tight text-twilight">How it works</h2>
        <div className="mt-12 grid gap-10 sm:grid-cols-3">
          {CAPABILITIES.map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-xl font-medium text-twilight">{item.title}</h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-twilight/70">{item.body}</p>
            </div>
          ))}
        </div>
        <Link
          href="/write"
          className="group mt-16 inline-flex items-center gap-2 font-display text-lg text-lake"
        >
          <span className="border-b border-lake/40 pb-0.5 transition-colors group-hover:border-lake">
            Enter the tool
          </span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </section>

      <footer className="bg-pine px-8 py-10">
        <div className="mx-auto flex max-w-4xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-sm text-glacier/70">Cairn — built for one person.</p>
          <Link href="/write" className="font-body text-sm text-glacier/70 underline underline-offset-4 hover:text-glacier">
            Enter the tool
          </Link>
        </div>
      </footer>
    </div>
  );
}
