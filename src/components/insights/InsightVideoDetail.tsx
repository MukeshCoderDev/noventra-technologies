import { ArrowLeft, ArrowRight, Film, Info, PlayCircle } from 'lucide-react';
import { getRelatedInsightItems, type InsightItem, type InsightVideo } from '../../data/insightsData';
import { getCapabilityBySlug } from '../../data/capabilitiesData';
import { ContentTypeBadge, DemoBadge } from './InsightBadges';

interface InsightVideoDetailProps {
  video: InsightVideo;
  onBack: () => void;
  onOpenItem: (item: InsightItem) => void;
  onGoCapabilities: (slug?: string) => void;
}

export function InsightVideoDetail({
  video,
  onBack,
  onOpenItem,
  onGoCapabilities,
}: InsightVideoDetailProps) {
  const relatedItems = getRelatedInsightItems(video.relatedSlugs);
  const relatedCapability = video.relatedCapabilitySlug
    ? getCapabilityBySlug(video.relatedCapabilitySlug)
    : undefined;

  const hasValidVideoSource = Boolean(video.videoUrl && video.videoUrl.trim().length > 0);

  return (
    <article className="bg-[#FDF6ED] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[980px] px-6 sm:px-10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#084145] hover:text-[#BD7D22] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Insights, Research &amp; Media</span>
        </button>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <ContentTypeBadge type="video" />
            <span className="rounded-full bg-white border border-[#E7DEC8] px-3 py-0.5 text-[11.5px] font-medium text-[#4B4437]">
              {video.category}
            </span>
            <DemoBadge label={hasValidVideoSource ? 'Demo Entry' : 'Placeholder Video Slot'} />
          </div>

          <h1 className="mt-5 font-editorial font-normal leading-[1.1] tracking-[-0.015em] text-[clamp(2rem,3.6vw,3.1rem)] text-[#0B2326]">
            {video.title}
          </h1>

          <p className="mt-3 text-[16px] leading-[1.64] text-[#313E3E] max-w-[65ch]">
            {video.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#625949]">
            <span>{video.durationLabel ?? 'Duration TBD'}</span>
            <span>
              {video.publishedDate ? `Published ${video.publishedDate}` : 'Release date unassigned'}
            </span>
          </div>
        </header>

        {/* Video Player or Honest Placeholder */}
        <section className="mt-8">
          {hasValidVideoSource ? (
            <div className="overflow-hidden rounded-3xl border border-[#E7DEC8] bg-[#0B2326]">
              <video
                src={video.videoUrl!}
                poster={video.posterUrl ?? undefined}
                controls
                preload="metadata"
                className="w-full aspect-video"
              >
                Your browser does not support HTML5 video playback.
              </video>
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-[#CBBFA3] bg-[#FAF5EB] px-6 py-16 sm:py-20 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#E7DEC8] bg-white">
                <Film className="h-6 w-6 text-[#084145]" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <p className="mt-5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8F5C14]">
                Video Asset Not Yet Attached
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[26px] text-[#0B2326]">
                Ready for Real Video Playback
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[#4B4437] max-w-xl mx-auto">
                No fake video URL has been added. Once a verified video file is ready, setting{' '}
                <span className="font-mono-tech text-[13px] text-[#0B2326]">videoUrl</span> (and
                optional <span className="font-mono-tech text-[13px] text-[#0B2326]">posterUrl</span>
                ) for this entry in <span className="font-mono-tech text-[13px]">insightsData.ts</span>{' '}
                enables native HTML5 video playback here automatically.
              </p>
            </div>
          )}
        </section>

        {/* Overview & Topics */}
        <section className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 rounded-2xl border border-[#E7DEC8] bg-white p-6">
            <h2 className="font-editorial font-normal text-[23px] text-[#0B2326]">
              Planned Topic Summary
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.68] text-[#313E3E]">
              {video.transcriptSummary}
            </p>
          </div>
          <div className="md:col-span-4 rounded-2xl border border-[#E7DEC8] bg-white p-6">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#625949]">
              Key Topics
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {video.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-[#E7DEC8] bg-[#FAF5EB] px-3 py-1 text-[12px] text-[#4B4437]"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </section>

        <div className="mt-7 rounded-2xl border border-[#BD7D22]/40 bg-white px-5 py-4 flex items-start gap-3 text-[13.5px] leading-[1.58] text-[#4B4437]">
          <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-[#0B2326]">Media transparency note:</strong> No placeholder clip
            is misrepresented as recorded Noventra media. Playback activates immediately when a valid
            source URL is connected.
          </p>
        </div>

        {/* Related Capability */}
        {relatedCapability && (
          <section className="mt-10 rounded-2xl border border-[#E7DEC8] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
              Related Articles &amp; <span className="text-[#BD7D22]">Media</span>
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
                    <p className="mt-2 text-[13px] leading-[1.56] text-[#4B4437]">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#084145]">
                    {item.type === 'video' ? (
                      <>
                        <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open video slot</span>
                      </>
                    ) : (
                      <>
                        <span>Read entry</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    )}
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
