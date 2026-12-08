import Link from 'next/link';
import {
  House, ArrowRight, ArrowUpRight, MagnifyingGlass, Globe, MapPin, NavigationArrow, ChartLineUp, UsersThree, Tag, EnvelopeSimple,
} from '@phosphor-icons/react/dist/ssr';

export const metadata = {
  title: '404 - Page Not Found',
  description: "The page you are looking for doesn't exist or has been moved.",
  alternates: { canonical: null },
  robots: {
    index: false,
    follow: true,
  },
};

const POPULAR = [
  { href: '/web-development', label: 'Web Development', desc: 'Websites and online stores', icon: Globe },
  { href: '/seo', label: 'SEO', desc: 'Get found on Google', icon: MagnifyingGlass },
  { href: '/digital-marketing', label: 'Digital Marketing', desc: 'Social media, Google and Meta Ads', icon: ChartLineUp },
  { href: '/influencer-marketing', label: 'Influencer Marketing', desc: 'Instagram and Facebook creators', icon: UsersThree },
  { href: '/pricing', label: 'Pricing', desc: 'Packages from ₹10,000', icon: Tag },
  { href: '/contact', label: 'Contact', desc: 'Talk to the team', icon: EnvelopeSimple },
];

export default function NotFound() {
  return (
    <main id="main-content" className="relative overflow-hidden bg-surface pt-28 sm:pt-36 pb-20 sm:pb-28">
      <style>{`
        @keyframes nf-float { 0%, 100% { transform: translateY(0) rotate(-8deg); } 50% { transform: translateY(-10px) rotate(6deg); } }
        @keyframes nf-dash { to { stroke-dashoffset: -40; } }
        .nf-float { animation: nf-float 4s ease-in-out infinite; }
        .nf-dash { animation: nf-dash 1.6s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .nf-float, .nf-dash { animation: none; } }
      `}</style>

      {/* Soft background glow and grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(109,40,217,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(109,40,217,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-primary/10 blur-[120px]" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
          {/* Left: message */}
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> Error 404
            </span>

            {/* 4 📍 4 */}
            <div aria-hidden="true" className="flex items-center justify-center lg:justify-start gap-1 sm:gap-2 font-heading font-bold text-on-surface leading-none text-[6.5rem] sm:text-[9rem] select-none">
              <span>4</span>
              <span className="nf-float inline-flex text-primary drop-shadow-[0_12px_20px_rgba(109,40,217,0.3)]">
                <MapPin weight="fill" className="w-[5.5rem] h-[5.5rem] sm:w-[8rem] sm:h-[8rem]" />
              </span>
              <span>4</span>
            </div>

            <h1 className="mt-6 text-3xl sm:text-5xl md:text-6xl font-heading font-bold text-on-surface leading-tight">
              Right address. Wrong turn.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-main-text leading-relaxed max-w-xl mx-auto lg:mx-0">
              You followed the directions, but this road doesn’t lead anywhere. The page may have moved, or the link may be out of date. Don’t worry, we’ll get you back on route.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-xl hover:bg-primary-dark transition-all shadow-md hover:shadow-primary/25"
              >
                <House size={18} weight="bold" /> Back to Home
              </Link>
              <Link
                href="/start-project"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-surface-container-lowest text-on-surface border border-outline font-semibold text-sm sm:text-base px-7 py-3.5 rounded-xl hover:border-primary/50 hover:text-primary transition-all"
              >
                Get a Quote <ArrowRight size={16} weight="bold" />
              </Link>
            </div>
          </div>

          {/* Right: playful "navigation" card */}
          <div className="relative">
            <div className="rounded-3xl border border-outline bg-surface-container-lowest shadow-xl shadow-primary/5 overflow-hidden">
              {/* Mini map */}
              <div className="relative h-44 sm:h-52 bg-[#F3F0FF] overflow-hidden" aria-hidden="true">
                <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full">
                  <path d="M-10 150 C 80 140, 120 60, 210 70 S 330 40, 420 30" fill="none" stroke="#fff" strokeWidth="22" strokeLinecap="round" />
                  <path d="M60 -10 C 70 60, 150 120, 140 220" fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" />
                  <path d="M260 220 C 270 150, 330 130, 420 140" fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" />
                  <path className="nf-dash" d="M40 160 C 100 150, 130 80, 205 78 S 300 70, 330 150" fill="none" stroke="#6D28D9" strokeWidth="4" strokeDasharray="10 10" strokeLinecap="round" />
                  <circle cx="40" cy="160" r="9" fill="#fff" stroke="#6D28D9" strokeWidth="4" />
                </svg>
                <span className="absolute left-[78%] top-[48%] -translate-x-1/2 -translate-y-full flex flex-col items-center">
                  <span className="rounded-full bg-on-surface text-white text-[10px] font-semibold px-2.5 py-1 mb-1 whitespace-nowrap">Page not found</span>
                  <MapPin size={34} weight="fill" className="text-red-500" />
                </span>
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-primary shadow-sm">
                  <NavigationArrow size={12} weight="fill" /> Recalculating route…
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <div className="flex items-start gap-3 rounded-2xl border border-dashed border-primary/40 bg-primary/[0.04] p-4">
                  <span className="w-9 h-9 shrink-0 rounded-lg bg-primary text-white flex items-center justify-center">
                    <NavigationArrow size={18} weight="fill" />
                  </span>
                  <span>
                    <span className="block font-heading font-bold text-lg text-on-surface">You’ve gone off route</span>
                    <span className="block text-sm text-main-text">Pick a new destination below and we’ll take you there.</span>
                  </span>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-on-surface mb-3">Suggested destinations</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {POPULAR.map(({ href, label, desc, icon: Icon }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          className="group flex items-center gap-3 rounded-xl border border-outline p-3 hover:border-primary/50 hover:bg-primary/[0.03] transition-all"
                        >
                          <span className="w-9 h-9 shrink-0 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                            <Icon size={18} weight="bold" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">{label}</span>
                            <span className="block text-xs text-text-light truncate">{desc}</span>
                          </span>
                          <ArrowUpRight size={14} weight="bold" className="text-text-light group-hover:text-primary transition-colors shrink-0" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
