import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import PageCTA from "@/components/sections/PageCTA";
import BreadcrumbHero from "@/components/ui/BreadcrumbHero";
import DarkSectionLining from "@/components/ui/DarkSectionLining";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { posts } from "@/data/posts";
import { siteConfig } from "@/data/site";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Phone,
} from "lucide-react";

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Insight Not Found" };
  }

  return {
    title: `${post.title} | Executive Insights`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedDate,
      authors: [post.author],
    },
  };
}

export default async function InsightDetailPage({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Curate 3 related articles prioritizing same pillar cleanly
  const samePillar = posts.filter((p) => p.slug !== post.slug && p.pillar === post.pillar);
  const otherPosts = posts.filter((p) => p.slug !== post.slug && p.pillar !== post.pillar);
  const relatedPosts = [...samePillar, ...otherPosts].slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: {
      "@type": "Person",
      name: post.author,
      url: siteConfig.domain,
    },
    publisher: {
      "@type": "Organization",
      name: "Dheeraj Aggarwal Advisory",
      url: siteConfig.domain,
    },
    datePublished: post.publishedDate,
    mainEntityOfPage: `${siteConfig.domain}/insights/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <BreadcrumbHero
        eyebrow={post.pillar || "EXECUTIVE INSIGHT"}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { label: "Insights", href: "/insights" },
          { label: post.pillar },
        ]}
        imageSrc={post.image || "/images/inner/about-philosophy-clarity.jpg"}
      />

      {/* Editorial 2-Column Reading Experience (LIGHT - 60px padding) */}
      <section className="py-[60px] bg-[#FFFFFF] border-b border-slate-200 font-sans">
        <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-6 md:px-8">
          {/* Top Return Link & Article Metadata Ribbon */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-[#1D4ED8] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} />
              <span>All Insights &amp; Playbooks</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs text-slate-500 font-medium">
              <span className="px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] font-semibold">
                {post.pillar}
              </span>
              <span className="text-slate-900 font-semibold">By {post.author}</span>
              {post.publishedDate && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#1D4ED8]" strokeWidth={2} />
                  {post.publishedDate}
                </span>
              )}
              {post.readTime && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#1D4ED8]" strokeWidth={2} />
                  {post.readTime}
                </span>
              )}
            </div>
          </div>

          {/* 2-Column Split Grid: Left Main Article (8 Cols) + Right Sticky Outline/Sidebar (4 Cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Main Editorial Article Column */}
            <article className="lg:col-span-8 min-w-0">
              {/* Featured Visual Cover */}
              {post.image && (
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 mb-8 shadow-[0_12px_32px_rgba(15,23,42,0.06)]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 800px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04040A]/55 via-transparent to-transparent pointer-events-none" />
                </div>
              )}

              {/* Highlighted Executive Summary Box */}
              {post.quickAnswer && (
                <div
                  id="executive-brief"
                  className="scroll-mt-28 p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-white border border-[#BFDBFE]/80 border-l-4 border-l-[#2563EB] mb-10 shadow-xs"
                >
                  <div className="flex items-center gap-2 mb-2.5">
                    <BookOpen className="w-4 h-4 text-[#1D4ED8]" strokeWidth={2} />
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#1D4ED8] font-bold">
                      Executive Brief
                    </span>
                  </div>

                  {post.question && (
                    <p className="text-xs sm:text-sm font-semibold text-slate-700 mb-2">
                      {post.question}
                    </p>
                  )}

                  <p className="text-base sm:text-[17px] text-[#0F172A] font-normal leading-relaxed">
                    {post.quickAnswer}
                  </p>
                </div>
              )}

              {/* Structured Essay Body Sections */}
              <div className="space-y-9">
                {post.sections?.map((section, idx) => (
                  <section
                    key={section.heading}
                    id={`section-${idx}`}
                    className="scroll-mt-28 pt-8 first:pt-0 border-t first:border-t-0 border-slate-200/80"
                  >
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <span className="font-mono text-xs font-bold text-[#1D4ED8] tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="h-3 w-px bg-slate-200" />
                      <span className="text-[10.5px] uppercase tracking-[0.16em] font-semibold text-slate-500">
                        Key Principle
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-normal text-slate-900 tracking-tight mb-3.5">
                      {section.heading}
                    </h2>

                    {section.content && (
                      <p className="text-sm sm:text-[15.5px] leading-[1.8] text-slate-600">
                        {section.content}
                      </p>
                    )}

                    {section.list && (
                      <ul className="mt-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 divide-y divide-slate-200/80 overflow-hidden">
                        {section.list.map((item) => (
                          <li
                            key={item}
                            className="px-5 py-3.5 flex items-start gap-3 text-xs sm:text-sm text-slate-800"
                          >
                            <span className="w-5 h-5 rounded-full bg-white border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3 h-3" strokeWidth={2.4} />
                            </span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
            </article>

            {/* Sticky Editorial Sidebar (Outline + Advisory Connect) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              {/* Article Index / Contents */}
              {post.sections && post.sections.length > 0 && (
                <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6">
                  <span className="text-[11px] uppercase tracking-[0.16em] font-bold text-[#1D4ED8] block mb-3">
                    In This Playbook
                  </span>

                  <nav aria-label="Article Sections" className="divide-y divide-slate-200/80">
                    {post.quickAnswer && (
                      <a
                        href="#executive-brief"
                        className="py-2.5 flex items-center justify-between gap-2 text-xs font-medium text-slate-700 hover:text-[#1D4ED8] transition-colors"
                      >
                        <span>00 · Executive Brief</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </a>
                    )}
                    {post.sections.map((section, idx) => (
                      <a
                        key={section.heading}
                        href={`#section-${idx}`}
                        className="py-2.5 flex items-start justify-between gap-2 text-xs font-medium text-slate-700 hover:text-[#1D4ED8] transition-colors"
                      >
                        <span className="leading-snug">
                          {String(idx + 1).padStart(2, "0")} · {section.heading}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* Direct Strategic Consultation Sidebar Card */}
              <div className="rounded-2xl bg-[#04040A] text-white p-6 border border-white/10 shadow-[0_18px_45px_rgba(4,4,10,0.14)] relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none opacity-60"
                  style={{
                    background:
                      "radial-gradient(circle at 90% 10%, rgba(37,99,235,0.28), transparent 65%)",
                  }}
                />
                <div className="relative z-10">
                  <span className="text-[10.5px] uppercase tracking-[0.18em] font-semibold text-[#93C5FD] block mb-2">
                    Executive Advisory
                  </span>
                  <h3 className="text-lg font-normal text-white leading-snug mb-2">
                    Apply This Framework in Your Business
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-5">
                    Schedule a private diagnostic call with Dheeraj Aggarwal to address commercial bottlenecks, CRM architecture, or growth systems.
                  </p>

                  <Button
                    href="/contact?type=strategy-call"
                    variant="primary"
                    size="sm"
                    className="w-full mb-3"
                  >
                    Book a Strategy Call
                  </Button>

                  <a
                    href={`tel:+${siteConfig.phoneRaw}`}
                    className="w-full py-2.5 px-4 rounded-full border border-white/15 hover:border-[#60A5FA]/50 text-xs font-medium text-slate-200 hover:text-white flex items-center justify-center gap-2 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#60A5FA]" strokeWidth={2} />
                    <span>{siteConfig.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Obsidian Author Dossier & Related Essays Band (DARK - 60px padding) */}
      <section className="py-[60px] bg-[#04040A] border-b border-white/10 relative overflow-hidden font-sans">
        <DarkSectionLining variant="blue" />

        <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-6 md:px-8 relative z-10 space-y-12">
          {/* Author Dossier Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#090F1E] border border-white/12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-[#60A5FA]/45 shrink-0 bg-[#040817]">
                <Image
                  src="/images/hero/dheeraj-studio-portrait.png"
                  alt="Dheeraj Aggarwal"
                  fill
                  sizes="80px"
                  className="object-cover object-top"
                />
              </div>

              <div className="max-w-2xl">
                <span className="text-[10.5px] uppercase tracking-[0.18em] font-semibold text-[#93C5FD] block mb-1">
                  About the Author
                </span>
                <h3 className="text-lg font-normal text-white mb-1.5">
                  Dheeraj Aggarwal
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Business Consultant, Founder of Web Tycoons (3,700+ web deliveries), Executive Advisor across clinical healthcare chains, and Co-Director of Happy Hospitality Club.
                </p>
              </div>
            </div>

            <Button
              href="/about"
              variant="secondary"
              size="sm"
              icon="right"
              className="shrink-0 self-start md:self-center"
            >
              View Executive Profile
            </Button>
          </div>

          {/* Related Insights Reading Grid */}
          {relatedPosts.length > 0 && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
                <SectionHeading
                  eyebrow="CONTINUE READING"
                  title="Related Strategic Insights"
                  light={false}
                  compact={true}
                  animate={false}
                  className="!mb-0"
                />
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93C5FD] hover:text-white transition-colors shrink-0"
                >
                  <span>Browse All Essays</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/insights/${rel.slug}`}
                    className="group rounded-2xl overflow-hidden bg-[#090F1E] border border-white/12 hover:border-[#60A5FA]/60 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#04040A] border-b border-white/10">
                        <Image
                          src={rel.image || "/images/inner/about-philosophy-clarity.jpg"}
                          alt={rel.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 400px"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#090F1E]/85 via-transparent to-transparent pointer-events-none" />
                      </div>

                      <div className="p-5 sm:p-6">
                        <div className="flex items-center justify-between gap-2 text-[11px] mb-2.5">
                          <span className="uppercase tracking-[0.14em] font-bold text-[#93C5FD] truncate">
                            {rel.pillar}
                          </span>
                          <span className="text-slate-400 shrink-0">{rel.readTime}</span>
                        </div>
                        <h4 className="text-base sm:text-lg font-normal text-white group-hover:text-[#93C5FD] transition-colors leading-snug mb-2">
                          {rel.title}
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                          {rel.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300 group-hover:text-white transition-colors">
                      <span>Read Playbook</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#60A5FA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <PageCTA
        title="Applying This Strategy to Your Organization?"
        description="Speak directly with Dheeraj Aggarwal regarding digital scaling, enterprise CRM workflows, and execution discipline."
        primaryAction={{
          label: "Book Strategy Call",
          href: "/contact?type=strategy-call",
        }}
        secondaryAction={{
          label: "Explore Consulting Services",
          href: "/consulting",
        }}
        light={true}
      />
    </>
  );
}
