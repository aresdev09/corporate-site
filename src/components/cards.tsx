import Image from "next/image";
import Link from "next/link";
import { serviceIcons, ArrowRight, ArrowUpRight, LinkedInIcon, MailIcon } from "@/components/icons";
import type { Service } from "@/lib/services";
import type { CaseStudy } from "@/lib/cases";
import type { Article } from "@/lib/insights";
import type { TeamMember } from "@/lib/team";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = serviceIcons[service.icon];
  return (
    <article className="card card-hover group relative flex h-full flex-col p-7 sm:p-8">
      <div className="flex items-start justify-between">
        <span className="flex h-14 w-14 items-center justify-center rounded-sm bg-ink-900 text-copper-300 transition-colors duration-300 group-hover:bg-ink-800">
          <Icon />
        </span>
        <span className="text-xs font-medium tracking-[0.18em] text-muted/65">{service.number}</span>
      </div>
      <h3 className="display mt-7 text-[1.65rem] leading-[1.1] text-ink-900">{service.title}</h3>
      <p className="mt-1 text-sm font-medium text-copper-700">{service.tagline}</p>
      <p className="mt-4 flex-1 text-[0.95rem] leading-[1.7] text-muted">{service.description}</p>
      <div className="mt-7 border-t border-ink-900/[0.08] pt-5">
        <Link
          href={`/services/${service.slug}`}
          className="link-arrow after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-4"
          aria-label={`Learn more about ${service.title}`}
        >
          Learn more <ArrowRight width={16} height={16} />
        </Link>
      </div>
    </article>
  );
}

export function CaseCard({ study, priority = false }: { study: CaseStudy; priority?: boolean }) {
  return (
    <article className="card card-hover group relative flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-800">
        <Image
          src={study.image}
          alt={study.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-transparent" aria-hidden="true" />
        <span className="absolute left-4 top-4 rounded-sm bg-paper/95 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-900">
          {study.industry}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-copper-700">{study.client}</p>
        <h3 className="display mt-3 text-[1.5rem] leading-[1.15] text-ink-900">{study.title}</h3>
        <p className="mt-3 flex-1 text-[0.9375rem] leading-[1.65] text-muted">{study.summary}</p>
        <div className="mt-6 flex items-end justify-between gap-4 border-t border-ink-900/[0.08] pt-5">
          <div>
            <p className="display text-[1.9rem] leading-none text-copper-600">{study.metrics[0].value}</p>
            <p className="mt-1 text-xs text-muted">{study.metrics[0].label}</p>
          </div>
          <span className="link-arrow shrink-0 pb-1">
            Read case study <ArrowUpRight width={16} height={16} />
          </span>
        </div>
      </div>
      <Link
        href={`/case-studies/${study.slug}`}
        className="absolute inset-0 focus-visible:outline-offset-4"
        aria-label={`Read the ${study.client} case study: ${study.title}`}
      />
    </article>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card card-hover group relative flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-800">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span className="font-semibold uppercase tracking-[0.14em] text-copper-700">{article.category}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-muted/40" />
          <time dateTime={article.date}>{article.dateLabel}</time>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-muted/40" />
          <span>{article.readTime}</span>
        </div>
        <h3 className="display mt-3 text-[1.5rem] leading-[1.18] text-ink-900">{article.title}</h3>
        <p className="mt-3 flex-1 text-[0.9375rem] leading-[1.65] text-muted">{article.excerpt}</p>
        <div className="mt-6 border-t border-ink-900/[0.08] pt-5">
          <span className="link-arrow">
            Read article <ArrowRight width={16} height={16} />
          </span>
        </div>
      </div>
      <Link
        href={`/insights/${article.slug}`}
        className="absolute inset-0 focus-visible:outline-offset-4"
        aria-label={`Read the article: ${article.title}`}
      />
    </article>
  );
}

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink-800">
        <Image
          src={member.image}
          alt={`Portrait of ${member.name}, ${member.role} at Northline Advisory`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top grayscale-[35%] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/65 via-ink-950/0 to-transparent opacity-80" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
          <span className="rounded-sm bg-ink-950/70 px-2.5 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-paper/90 backdrop-blur-sm">
            {member.location}
          </span>
          <div className="flex gap-2">
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on LinkedIn`}
              className="flex h-9 w-9 items-center justify-center rounded-sm bg-paper/95 text-ink-900 transition-colors hover:bg-copper-600 hover:text-white"
            >
              <LinkedInIcon width={16} height={16} />
            </a>
            <a
              href={`mailto:${member.email}`}
              aria-label={`Email ${member.name}`}
              className="flex h-9 w-9 items-center justify-center rounded-sm bg-paper/95 text-ink-900 transition-colors hover:bg-copper-600 hover:text-white"
            >
              <MailIcon width={16} height={16} />
            </a>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <h3 className="display text-[1.55rem] leading-tight text-ink-900">{member.name}</h3>
        <p className="mt-1 text-sm font-medium text-copper-700">{member.role}</p>
        <p className="mt-3 text-[0.9rem] leading-[1.7] text-muted">{member.bio}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-4" aria-label={`${member.name}'s focus areas`}>
          {member.focus.map((f) => (
            <li key={f} className="rounded-full border border-ink-900/10 px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-muted">
              {f}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
