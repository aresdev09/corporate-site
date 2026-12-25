import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArticleCard } from "@/components/cards";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/page-hero";
import { ArrowRight } from "@/components/icons";
import { articles, articleBySlug } from "@/lib/insights";
import { team } from "@/lib/team";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articleBySlug[slug];
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title: `${article.title} | Northline Advisory`,
      description: article.excerpt,
      url: `/insights/${article.slug}`,
      publishedTime: article.date,
      authors: [article.author],
      images: [{ url: article.image, width: 1200, height: 800, alt: article.imageAlt }],
    },
  };
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const article = articleBySlug[slug];
  if (!article) notFound();

  const author = team.find((m) => m.name === article.author);
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    author: { "@type": "Person", name: article.author, jobTitle: article.authorRole },
    publisher: { "@type": "Organization", name: "Northline Advisory" },
    image: article.image,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article>
        <header className="on-dark relative isolate overflow-hidden bg-ink-900 text-paper">
          <div className="bg-grid-dark absolute inset-0 -z-10 opacity-50" aria-hidden="true" />
          <div className="glow-copper absolute -top-32 right-[-8%] -z-10 h-[30rem] w-[30rem] opacity-50" aria-hidden="true" />
          <div className="wrap pb-14 pt-12 sm:pb-16 sm:pt-14">
            <nav aria-label="Breadcrumb" className="mb-10">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-paper/55">
                <li><Link href="/" className="transition-colors hover:text-paper">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/insights" className="transition-colors hover:text-paper">Insights</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-paper/80">{article.category}</li>
              </ol>
            </nav>
            <div className="hero-rise max-w-4xl">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
                <span className="rounded-sm bg-copper-500 px-2.5 py-1 font-semibold uppercase tracking-[0.14em] text-white">
                  {article.category}
                </span>
                <time dateTime={article.date} className="text-paper/60">{article.dateLabel}</time>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-paper/30" />
                <span className="text-paper/60">{article.readTime}</span>
              </div>
              <h1 className="display mt-6 text-[clamp(2.4rem,5.6vw,4.25rem)] leading-[1.04] text-paper">
                {article.title}
              </h1>
              <p className="mt-6 max-w-2xl text-[1.0625rem] leading-[1.75] text-paper/70 sm:text-lg">{article.excerpt}</p>
              <div className="mt-8 flex items-center gap-3 text-sm">
                {author && (
                  <span className="relative block h-11 w-11 overflow-hidden rounded-full ring-2 ring-white/15">
                    <Image src={author.image} alt="" fill sizes="44px" className="object-cover object-top" />
                  </span>
                )}
                <span>
                  <span className="block font-semibold text-paper">{article.author}</span>
                  <span className="block text-xs text-paper/55">{article.authorRole}</span>
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="bg-paper">
          <div className="wrap pt-10 sm:pt-12">
            <Reveal>
              <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-ink-800 shadow-[var(--shadow-card)]">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 1200px, 94vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="wrap grid gap-12 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
            <div className="prose-northline min-w-0 max-w-[44rem]">
              {article.body.map((block, i) => {
                if (block.type === "heading") return <h2 key={i}>{block.text}</h2>;
                if (block.type === "quote") return <blockquote key={i}>{block.text}</blockquote>;
                if (block.type === "list")
                  return (
                    <ul key={i}>
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                return <p key={i}>{block.text}</p>;
              })}
            </div>

            <aside className="lg:pt-2">
              <div className="lg:sticky lg:top-36">
                {author && (
                  <div className="card p-6">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-ink-800">
                      <Image
                        src={author.image}
                        alt={`Portrait of ${author.name}`}
                        fill
                        sizes="(min-width: 1024px) 17rem, 90vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <p className="mt-5 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-copper-700">
                      About the author
                    </p>
                    <p className="display mt-2 text-[1.5rem] leading-none text-ink-900">{author.name}</p>
                    <p className="mt-1 text-sm text-muted">{author.role}</p>
                    <p className="mt-3 text-[0.875rem] leading-[1.7] text-muted">{author.bio}</p>
                    <Link href="/team" className="link-arrow mt-4 text-[0.8125rem]">
                      Full profile <ArrowRight width={14} height={14} />
                    </Link>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </article>

      <section className="section border-t border-ink-900/[0.08] bg-paper-2/50" aria-labelledby="related-articles-heading">
        <div className="wrap">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Keep reading</p>
              <h2 id="related-articles-heading" className="display mt-5 text-[clamp(2rem,3.8vw,3rem)] text-ink-900">
                More insights
              </h2>
            </div>
            <Link href="/insights" className="link-arrow shrink-0 sm:pb-2">
              All insights <ArrowRight width={16} height={16} />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((a, i) => (
              <Reveal key={a.slug} delay={i * 90} className="h-full">
                <ArticleCard article={a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Turn thinking into action"
        title={
          <>
            Is this on your agenda? <em className="italic text-copper-300">Let&apos;s compare notes.</em>
          </>
        }
        body="A partner will listen to your situation and tell you honestly whether we are well placed to help — within one business day, no obligation."
        primary={{ label: "Get in touch", href: "/contact" }}
        secondary={{ label: "Explore our services", href: "/services" }}
      />
    </>
  );
}
