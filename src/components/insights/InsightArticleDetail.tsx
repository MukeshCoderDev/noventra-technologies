import { ArrowLeft, ArrowRight, Clock, Info } from 'lucide-react';
import { getRelatedInsightItems, type InsightArticle, type InsightItem } from '../../data/insightsData';
import { getCapabilityBySlug } from '../../data/capabilitiesData';
import { ContentTypeBadge, DemoBadge } from './InsightBadges';

interface InsightArticleDetailProps {
  article: InsightArticle;
  onBack: () => void;
  onOpenItem: (item: InsightItem) => void;
  onGoCapabilities: (slug?: string) => void;
}

export function InsightArticleDetail({
  article,
  onBack,
  onOpenItem,
  onGoCapabilities,
}: InsightArticleDetailProps) {
  const relatedItems = getRelatedInsightItems(article.relatedSlugs);
  const relatedCapability = article.relatedCapabilitySlug
    ? getCapabilityBySlug(article.relatedCapabilitySlug)
    : undefined;

  return (
    <article className="bg-[#FDF6ED] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[920px] px-6 sm:px-10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#084145] hover:text-[#BD7D22] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Insights, Research &amp; Media</span>
        </button>

        <header className="mt-8 border-b border-[#E7DEC8] pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <ContentTypeBadge type={article.type} />
            <span className="rounded-full bg-white border border-[#E7DEC8] px-3 py-0.5 text-[11.5px] font-medium text-[#4B4437]">
              {article.category}
            </span>
            {article.isDemo && <DemoBadge label="Demo Educational Content" />}
          </div>

          <h1 className="mt-5 font-editorial font-normal leading-[1.1] tracking-[-0.015em] text-[clamp(2rem,3.6vw,3.15rem)] text-[#0B2326]">
            {article.title}
          </h1>

          <p className="mt-4 text-[16.5px] leading-[1.64] text-[#313E3E]">{article.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#625949]">
            <span>{article.authorLabel}</span>
            <span>
              {article.publishedDate ? `Published ${article.publishedDate}` : 'Publication date unassigned (demo)'}
            </span>
            {article.readingTime && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readingTime}
              </span>
            )}
          </div>
        </header>

        {article.isDemo && (
          <div className="mt-7 rounded-2xl border border-[#BD7D22]/40 bg-white px-5 py-4 flex items-start gap-3 text-[13.5px] leading-[1.58] text-[#4B4437]">
            <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-[#0B2326]">Demonstration content notice:</strong> This
              educational draft illustrates how Noventra&apos;s Insights and Research pages work. It
              does not report original research studies, proprietary statistics, or formal company
              announcements.
            </p>
          </div>
        )}

        {/* Key Takeaways */}
        <section className="mt-8 rounded-2xl border border-[#E7DEC8] bg-[#FAF5EB] p-6 sm:p-7">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#BD7D22]">
            Key Takeaways
          </p>
          <ul className="mt-3.5 space-y-2.5 text-[14.5px] leading-[1.6] text-[#313E3E]">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 rounded-full bg-[#084145] shrink-0"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Article Body */}
        <div className="mt-10 space-y-9">
          {article.body.map((section) => (
            <section key={section.heading}>
              <h2 className="font-editorial font-normal text-[27px] leading-snug text-[#0B2326]">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 text-[15.5px] leading-[1.72] text-[#313E3E]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 space-y-2.5 text-[15px] leading-[1.64] text-[#313E3E]">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#BD7D22] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Related Capability Link */}
        {relatedCapability && (
          <section className="mt-12 rounded-2xl border border-[#E7DEC8] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#625949]">
                Related Capability
              </p>
              <h3 className="mt-1 font-editorial font-normal text-[22px] text-[#0B2326]">
                {relatedCapability.name}
              </h3>
              <p className="mt-1 text-[13.5px] text-[#4B4437]">{relatedCapability.shortTagline}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                onGoCapabilities(relatedCapability.slug);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-5 py-2.5 text-[13.5px] font-medium text-white whitespace-nowrap shrink-0 transition-colors"
            >
              <span>View capability</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </section>
        )}

        {/* Related Content */}
        {relatedItems.length > 0 && (
          <section className="mt-14 pt-10 border-t border-[#E7DEC8]">
            <h2 className="font-editorial font-normal text-[28px] text-[#0B2326]">
              Related Insights &amp; <span className="text-[#BD7D22]">Media</span>
            </h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenItem(item)}
                  className="text-left flex flex-col justify-between rounded-2xl border border-[#E7DEC8] bg-white p-5 hover:border-[#084145]/40 transition-colors"
                >
                  <div>
                    <ContentTypeBadge type={item.type} />
                    <h3 className="mt-3 font-editorial font-normal text-[20px] leading-snug text-[#0B2326]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.56] text-[#4B4437] line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#084145]">
                    <span>{item.type === 'video' ? 'Open video slot' : 'Read entry'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
