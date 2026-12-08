import Link from 'next/link';
import Image from '@/components/CmsImage';
import { Star, MapPin, Clock, FileText, Wallet, ArrowUpRight, GoogleLogo, ShieldCheck } from '@phosphor-icons/react/dist/ssr';
import { getPublicTrust } from '@/lib/website_trust';
import { getInitialPublicTeam } from '@/lib/public-team';
import { imageCropStyle } from '@/lib/image-crop';
import { toyonProject } from '@/lib/projects';

// Trust section for service pages. Every item comes from real data: published
// reviews and the public team in Founder OS, the office address and the live
// project list. Parts without data are hidden, never filled with placeholders.

const formatDate = (value) => {
  if (!value) return '';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
};

const initials = (name) => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

export default async function ServiceTrust({ spendLabel = 'Advertising spend' }) {
  const [trust, team] = await Promise.all([getPublicTrust(), getInitialPublicTeam()]);
  const reviews = (trust.reviews || []).slice(0, 2);
  const rating = trust.rating || { count: 0 };
  const people = (team || []).slice(0, 4);

  const facts = [
    { icon: MapPin, title: 'A real office you can visit', text: 'Shree Eklingji Residency 2, Sanand, Ahmedabad 382110, Gujarat.' },
    { icon: Clock, title: 'Reachable when you need us', text: 'Monday to Saturday, 9:00 AM to 8:00 PM, by phone, WhatsApp or email.' },
    { icon: FileText, title: 'Written scope before any work', text: 'You get the deliverables, timelines and costs in writing before we start.' },
    { icon: Wallet, title: 'No hidden costs', text: `${spendLabel} is shown separately from our fee and agreed with you first.` },
  ];

  return (
    <section className="py-14 sm:py-20 bg-surface-container-lowest border-y border-outline/60" aria-labelledby="service-trust-heading">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary mb-3">
          <ShieldCheck size={16} weight="bold" /> Why businesses trust us
        </span>
        <h2 id="service-trust-heading" className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-on-surface leading-tight max-w-3xl">
          Real people, a real office and work you can check.
        </h2>

        <div className="mt-10 grid lg:grid-cols-[1.15fr_1fr] gap-6">
          {/* Reviews and live work */}
          <div className="flex flex-col gap-6">
            {reviews.length > 0 && (
              <div className="rounded-3xl border border-outline bg-surface p-6 sm:p-8">
                {rating.count > 0 && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-5">
                    <span className="text-3xl font-heading font-bold text-on-surface">{Number(rating.average).toFixed(1)}</span>
                    <span className="flex gap-0.5" aria-label={`Rated ${Number(rating.average).toFixed(1)} out of 5`}>
                      {[1, 2, 3, 4, 5].map(n => <Star key={n} size={18} weight="fill" className={n <= Math.round(rating.average) ? 'text-amber-400' : 'text-outline-variant'} />)}
                    </span>
                    <span className="text-sm text-main-text">from {rating.count} client review{rating.count === 1 ? '' : 's'}{rating.sources?.length ? ` on ${rating.sources.join(', ')}` : ''}</span>
                  </div>
                )}
                <div className="space-y-6">
                  {reviews.map(review => (
                    <figure key={review.id}>
                      <blockquote className="text-base sm:text-lg text-on-surface leading-relaxed">“{review.review_text.trim()}”</blockquote>
                      <figcaption className="mt-4 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-full bg-primary/10 text-primary font-heading font-bold flex items-center justify-center shrink-0">{initials(review.reviewer_name.replace(/^(mr|mrs|ms|dr)\.?\s*/i, ''))}</span>
                        <span className="text-sm">
                          <span className="block font-semibold text-on-surface">{review.reviewer_name}</span>
                          <span className="block text-text-light">
                            {[review.reviewer_role, review.business_name].filter(Boolean).join(', ')}
                            {review.source ? ` · ${review.source} review` : ''}
                            {formatDate(review.review_date) ? ` · ${formatDate(review.review_date)}` : ''}
                          </span>
                        </span>
                        {review.source === 'Google' && <GoogleLogo size={20} weight="bold" className="ml-auto text-text-light shrink-0" aria-hidden="true" />}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {toyonProject && (
              <Link href={`/projects/${toyonProject.slug}`} className="group rounded-3xl border border-outline bg-surface p-6 sm:p-8 flex items-start justify-between gap-4 hover:border-primary/50 transition-colors">
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-primary mb-2">Live client work</span>
                  <span className="block text-xl font-heading font-bold text-on-surface group-hover:text-primary transition-colors">{toyonProject.title}</span>
                  <span className="block mt-1 text-sm text-main-text leading-relaxed">{toyonProject.desc}</span>
                </span>
                <ArrowUpRight size={20} weight="bold" className="text-text-light group-hover:text-primary transition-colors shrink-0 mt-1" />
              </Link>
            )}
          </div>

          {/* Team and facts */}
          <div className="flex flex-col gap-6">
            {people.length > 0 && (
              <div className="rounded-3xl border border-outline bg-surface p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-on-surface mb-4">Who you work with</p>
                <ul className="space-y-4">
                  {people.map(person => (
                    <li key={person.id} className="flex items-center gap-3">
                      <span className="relative w-12 h-12 rounded-full overflow-hidden bg-primary/10 text-primary font-heading font-bold flex items-center justify-center shrink-0">
                        {person.profile_image_url
                          ? <Image src={person.profile_image_url} alt={`${person.name}, ${person.role}`} fill sizes="48px" className="object-cover" style={imageCropStyle(person.profile_image_crop)} loading="lazy" />
                          : initials(person.name)}
                      </span>
                      <span className="text-sm">
                        <span className="block font-semibold text-on-surface">{person.name}</span>
                        <span className="block text-text-light">{person.role}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href="/about" className="inline-flex items-center gap-1.5 mt-5 text-sm font-semibold text-primary hover:underline underline-offset-4">Meet the team <ArrowUpRight size={14} weight="bold" /></Link>
              </div>
            )}

            <ul className="grid sm:grid-cols-2 gap-4">
              {facts.map(({ icon: Icon, title, text }) => (
                <li key={title} className="rounded-2xl border border-outline bg-surface p-5">
                  <span className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3"><Icon size={18} weight="bold" /></span>
                  <span className="block font-semibold text-on-surface">{title}</span>
                  <span className="block mt-1 text-sm text-main-text leading-relaxed">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
