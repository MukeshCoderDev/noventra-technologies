import { useState } from 'react';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import { VIDEO_ANNOTATION_STEPS, type VideoExampleStep } from '../../data/capabilitiesData';

function VideoFrameIllustration({ type }: { type: VideoExampleStep['visualType'] }) {
  return (
    <svg
      viewBox="0 0 420 220"
      className="w-full h-auto rounded-2xl border border-[#E7DEC8] bg-[#FDF6ED]"
      role="img"
      aria-label={`Illustrative diagram for video annotation step: ${type}`}
    >
      {/* Subtle studio canvas frame */}
      <rect x="16" y="16" width="388" height="156" rx="12" fill="#FFFFFF" stroke="#E7DEC8" strokeWidth="1.5" />
      {/* Road / scene floor */}
      <rect x="16" y="128" width="388" height="44" fill="#FAF5EB" />
      <line x1="16" y1="128" x2="404" y2="128" stroke="#E7DEC8" strokeWidth="1.2" />
      {/* Road dashes */}
      <line x1="38" y1="150" x2="88" y2="150" stroke="#DDD3BD" strokeWidth="3" strokeLinecap="round" />
      <line x1="128" y1="150" x2="178" y2="150" stroke="#DDD3BD" strokeWidth="3" strokeLinecap="round" />
      <line x1="218" y1="150" x2="268" y2="150" stroke="#DDD3BD" strokeWidth="3" strokeLinecap="round" />
      <line x1="308" y1="150" x2="358" y2="150" stroke="#DDD3BD" strokeWidth="3" strokeLinecap="round" />

      {/* Simple street sign */}
      <line x1="336" y1="74" x2="336" y2="132" stroke="#084145" strokeWidth="3" />
      <circle cx="336" cy="64" r="13" fill="#BD7D22" fillOpacity="0.2" stroke="#BD7D22" strokeWidth="2" />
      <circle cx="336" cy="64" r="4" fill="#BD7D22" />

      {/* Simple pedestrian figure */}
      <circle cx="96" cy="84" r="9" fill="#084145" fillOpacity="0.18" stroke="#084145" strokeWidth="2" />
      <line x1="96" y1="93" x2="96" y2="120" stroke="#084145" strokeWidth="3" strokeLinecap="round" />
      <line x1="96" y1="102" x2="85" y2="112" stroke="#084145" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="96" y1="102" x2="108" y2="110" stroke="#084145" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="96" y1="120" x2="88" y2="138" stroke="#084145" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="96" y1="120" x2="105" y2="138" stroke="#084145" strokeWidth="2.5" strokeLinecap="round" />

      {/* Simple bicycle */}
      <g transform={type === 'track' ? 'translate(54,0)' : 'translate(0,0)'}>
        <circle cx="192" cy="128" r="16" fill="none" stroke="#084145" strokeWidth="2.5" />
        <circle cx="242" cy="128" r="16" fill="none" stroke="#084145" strokeWidth="2.5" />
        <path d="M192 128L212 106L242 128L216 128Z" fill="none" stroke="#084145" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="212" y1="106" x2="207" y2="96" stroke="#084145" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="234" y1="106" x2="242" y2="128" stroke="#084145" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="227" y1="103" x2="239" y2="103" stroke="#084145" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Step-specific teaching overlays */}
      {type === 'receive' && (
        <g>
          <rect x="28" y="28" width="178" height="28" rx="14" fill="#084145" />
          <circle cx="44" cy="42" r="6" fill="#F4C76E" />
          <text x="58" y="46" fill="#FFFFFF" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            RIGHTS CLEARED · CLIP 01
          </text>
        </g>
      )}

      {type === 'identify' && (
        <g>
          <circle cx="96" cy="108" r="4" fill="#BD7D22" />
          <circle cx="217" cy="116" r="4" fill="#BD7D22" />
          <circle cx="336" cy="64" r="4" fill="#BD7D22" />
          <text x="72" y="64" fill="#084145" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            pedestrian
          </text>
          <text x="197" y="84" fill="#084145" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            bicycle
          </text>
          <text x="322" y="42" fill="#084145" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            sign
          </text>
        </g>
      )}

      {(type === 'boxes' || type === 'review') && (
        <g>
          <rect x="74" y="68" width="44" height="76" rx="3" fill="#084145" fillOpacity="0.06" stroke="#084145" strokeWidth="2" strokeDasharray={type === 'review' ? undefined : '4 2'} />
          <rect x="74" y="54" width="60" height="14" rx="2" fill="#084145" />
          <text x="79" y="64" fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            person
          </text>

          <rect x="170" y="90" width="94" height="60" rx="3" fill="#BD7D22" fillOpacity="0.07" stroke="#BD7D22" strokeWidth="2" />
          <rect x="170" y="76" width="52" height="14" rx="2" fill="#BD7D22" />
          <text x="176" y="86" fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            bicycle
          </text>

          <rect x="318" y="46" width="36" height="36" rx="3" fill="#084145" fillOpacity="0.06" stroke="#084145" strokeWidth="1.8" />
          {type === 'review' && (
            <g>
              <rect x="28" y="28" width="144" height="24" rx="12" fill="#084145" />
              <text x="41" y="44" fill="#F4C76E" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                QA REVIEW PASSED
              </text>
            </g>
          )}
        </g>
      )}

      {type === 'track' && (
        <g>
          <rect x="170" y="90" width="94" height="60" rx="3" fill="none" stroke="#BD7D22" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.55" />
          <line x1="217" y1="118" x2="269" y2="118" stroke="#BD7D22" strokeWidth="2" strokeDasharray="3 3" />
          <polygon points="274,118 265,113 265,123" fill="#BD7D22" />
          <rect x="224" y="90" width="94" height="60" rx="3" fill="#BD7D22" fillOpacity="0.08" stroke="#BD7D22" strokeWidth="2.2" />
          <rect x="224" y="74" width="76" height="16" rx="3" fill="#084145" />
          <text x="230" y="85" fill="#F4C76E" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            BIKE #1 · F20
          </text>
        </g>
      )}

      {type === 'transcript' && (
        <g>
          <rect x="34" y="28" width="248" height="32" rx="8" fill="#084145" fillOpacity="0.92" />
          <text x="46" y="48" fill="#FDF6ED" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            00:08 &quot;Cyclist approaching crossing.&quot;
          </text>
        </g>
      )}

      {type === 'export' && (
        <g>
          <rect x="28" y="26" width="224" height="92" rx="10" fill="#0B2326" />
          <text x="42" y="48" fill="#F4C76E" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            {'{ "clip_id": "demo_01",'}
          </text>
          <text x="42" y="64" fill="#FDF6ED" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            {'  "scene": "crossing_A",'}
          </text>
          <text x="42" y="80" fill="#FDF6ED" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            {'  "track_id": "bike_1",'}
          </text>
          <text x="42" y="96" fill="#FDF6ED" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            {'  "box": [170, 90, 94, 60] }'}
          </text>
        </g>
      )}

      {/* Timeline bar along the bottom */}
      <rect x="16" y="186" width="388" height="16" rx="8" fill="#E7DEC8" />
      {type === 'scenes' ? (
        <>
          <rect x="16" y="186" width="142" height="16" rx="8" fill="#084145" />
          <rect x="162" y="186" width="128" height="16" rx="4" fill="#BD7D22" />
          <rect x="294" y="186" width="110" height="16" rx="8" fill="#0E5A5F" opacity="0.65" />
          <text x="54" y="197" fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Scene A
          </text>
          <text x="206" y="197" fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Scene B
          </text>
          <text x="330" y="197" fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Scene C
          </text>
        </>
      ) : (
        <>
          <rect x="16" y="186" width="196" height="16" rx="8" fill="#084145" />
          <circle cx="212" cy="194" r="7" fill="#BD7D22" stroke="#FFFFFF" strokeWidth="2" />
          <text x="30" y="197" fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            00:00 ── Educational timeline
          </text>
        </>
      )}
    </svg>
  );
}

export function VideoAnnotationExample() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const current = VIDEO_ANNOTATION_STEPS[activeStepIdx];

  return (
    <section
      id="video-example"
      className="bg-white py-20 sm:py-24 border-b border-[#E7DEC8]"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="h-[1.5px] w-8 bg-[#BD7D22]" aria-hidden="true" />
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Video Annotation Example
              </p>
            </div>
            <h2 className="font-editorial font-normal text-[clamp(2rem,3.1vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-[#0B2326]">
              How a Rights-Cleared Video Becomes Structured <span className="text-[#BD7D22]">Data</span>.
            </h2>
          </div>

          <div className="inline-flex items-start gap-2.5 rounded-xl border border-[#BD7D22]/35 bg-[#FDF6ED] px-4 py-3 text-[12.5px] text-[#4B4437] max-w-sm">
            <Info className="h-4 w-4 text-[#BD7D22] shrink-0 mt-0.5" />
            <span>
              <strong>Educational example only:</strong> Illustrates how a video workflow operates;
              not a completed Noventra client project.
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive 8-step selector list */}
          <ol className="lg:col-span-5 space-y-2">
            {VIDEO_ANNOTATION_STEPS.map((item, idx) => {
              const selected = idx === activeStepIdx;
              return (
                <li key={item.code}>
                  <button
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    aria-pressed={selected}
                    className={`w-full rounded-xl border px-4 py-3 text-left flex items-center gap-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
                      selected
                        ? 'border-[#084145] bg-[#FDF6ED] text-[#0B2326]'
                        : 'border-[#E7DEC8] bg-white text-[#4B4437] hover:bg-[#FAF5EB]'
                    }`}
                  >
                    <span
                      className={`font-mono-tech text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                        selected
                          ? 'bg-[#084145] text-[#F4C76E]'
                          : 'bg-[#FAF5EB] text-[#BD7D22]'
                      }`}
                    >
                      {item.code}
                    </span>
                    <span className={`text-[13.5px] ${selected ? 'font-semibold' : 'font-medium'}`}>
                      {item.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Visual illustration & plain-English explanation */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E7DEC8] bg-[#FAF5EB] p-6 sm:p-8">
              <VideoFrameIllustration type={current.visualType} />

              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.12em] text-[#BD7D22]">
                    Step {current.code} of 08
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#084145] bg-white border border-[#E7DEC8] rounded-full px-3 py-1">
                    {current.outputLabel}
                  </span>
                </div>

                <h3 className="mt-3 font-editorial font-normal text-[26px] text-[#0B2326] leading-snug">
                  {current.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#313E3E]">
                  {current.explanation}
                </p>

                <div className="mt-6 pt-5 border-t border-[#E7DEC8] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStepIdx(
                        (prev) => (prev - 1 + VIDEO_ANNOTATION_STEPS.length) % VIDEO_ANNOTATION_STEPS.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#084145]/40 bg-white hover:bg-[#084145]/5 px-4 py-2 text-[13px] font-medium text-[#084145] transition-colors"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Previous step</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveStepIdx((prev) => (prev + 1) % VIDEO_ANNOTATION_STEPS.length)
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#084145] hover:bg-[#063134] px-5 py-2 text-[13px] font-medium text-white transition-colors"
                  >
                    <span>Next step</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
