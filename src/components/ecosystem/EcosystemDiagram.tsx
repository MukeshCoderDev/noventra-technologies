import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Eye,
  Info,
  MessageSquareText,
} from 'lucide-react';
import {
  CROSS_CUTTING_NODES,
  ECOSYSTEM_LAYERS,
  resolveCapabilityName,
  type DiagramNodeId,
  type EcosystemLayerId,
} from '../../data/ecosystemData';

interface EcosystemDiagramProps {
  onOpenCapability: (slug: string) => void;
}

export function EcosystemDiagram({ onOpenCapability }: EcosystemDiagramProps) {
  const [selectedId, setSelectedId] = useState<DiagramNodeId>('data-intelligence');

  const selectedLayer = ECOSYSTEM_LAYERS.find((layer) => layer.id === selectedId);
  const selectedCrossCutting = CROSS_CUTTING_NODES.find((node) => node.id === selectedId);
  const activeDetail = selectedLayer ?? selectedCrossCutting ?? ECOSYSTEM_LAYERS[0];

  const isLayerHighlightedByBridge = (layerId: EcosystemLayerId): boolean => {
    if (!selectedCrossCutting) return false;
    return selectedCrossCutting.spansLayerIds.includes(layerId);
  };

  return (
    <section id="ecosystem-diagram" className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E7DEC8]">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
            <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
              Interactive Ecosystem Map
            </p>
          </div>
          <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
            How Every Layer <span className="text-[#BD7D22]">Connects</span>.
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.62] text-[#313E3E]">
            Click any stage in the core flow—or either cross-cutting capability bridge—to see what
            happens, why it matters, what goes in, what comes out, and which capabilities connect.
          </p>
        </div>

        {/* Illustrative note */}
        <div className="mt-6 rounded-2xl border border-[#BD7D22]/30 bg-[#FDF6ED] px-4 py-3 flex items-start gap-2.5 text-[13px] leading-[1.55] text-[#4B4437] max-w-3xl">
          <Info className="h-4 w-4 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            This diagram is an <strong className="text-[#0B2326]">illustrative workflow</strong>{' '}
            showing how Noventra&apos;s capabilities can fit together. Actual workflows vary based
            on each project&apos;s data, permissions, and quality requirements.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Interactive layered architecture + cross-cutting bridges */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_210px] gap-4 items-stretch">
              {/* Sequential 6-layer spine */}
              <div className="flex flex-col" role="list" aria-label="Connected ecosystem layers">
                {ECOSYSTEM_LAYERS.map((layer, index) => {
                  const isSelected = selectedId === layer.id;
                  const isSpanned = isLayerHighlightedByBridge(layer.id);
                  const touchingBridges = CROSS_CUTTING_NODES.filter((bridge) =>
                    bridge.spansLayerIds.includes(layer.id)
                  );

                  return (
                    <div key={layer.id} role="listitem" className="flex flex-col items-stretch">
                      <button
                        type="button"
                        onClick={() => setSelectedId(layer.id)}
                        aria-pressed={isSelected}
                        className={`w-full text-left rounded-2xl border px-5 py-4 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
                          isSelected
                            ? 'bg-[#084145] border-[#084145] text-white shadow-[0_12px_26px_-16px_rgba(8,65,69,0.5)]'
                            : isSpanned
                              ? 'bg-[#FDF6ED] border-[#BD7D22] text-[#0B2326] shadow-[0_8px_18px_-14px_rgba(189,125,34,0.35)]'
                              : 'bg-[#FAF5EB]/70 border-[#E7DEC8] text-[#0B2326] hover:bg-[#FDF6ED] hover:border-[#084145]/45'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-baseline gap-3">
                            <span
                              className={`font-mono-tech text-[11.5px] font-medium shrink-0 ${
                                isSelected ? 'text-[#E7C280]' : 'text-[#BD7D22]'
                              }`}
                            >
                              {layer.order}
                            </span>
                            <div>
                              <p
                                className={`text-[15px] sm:text-[16px] font-semibold leading-snug ${
                                  isSelected ? 'text-white' : 'text-[#0B2326]'
                                }`}
                              >
                                {layer.label}
                              </p>
                              <p
                                className={`mt-1 text-[13px] leading-snug ${
                                  isSelected ? 'text-white/80' : 'text-[#4B4437]'
                                }`}
                              >
                                {layer.shortDesc}
                              </p>
                            </div>
                          </div>
                          <span
                            className={`mt-0.5 text-[11px] font-mono-tech uppercase tracking-[0.08em] shrink-0 ${
                              isSelected
                                ? 'text-[#E7C280]'
                                : isSpanned
                                  ? 'text-[#8F5C14]'
                                  : 'text-[#625949]'
                            }`}
                          >
                            {isSelected ? 'Selected' : isSpanned ? 'Connected' : 'Inspect'}
                          </span>
                        </div>

                        {/* Subtle inline bridge indicators for mobile/tablet clarity */}
                        {touchingBridges.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5 pl-7">
                            {touchingBridges.map((bridge) => {
                              const bridgeSelected = selectedId === bridge.id;
                              return (
                                <span
                                  key={bridge.id}
                                  className={`rounded-full border px-2 py-0.5 text-[10.5px] font-mono-tech ${
                                    isSelected
                                      ? 'border-white/25 bg-white/10 text-white/90'
                                      : bridgeSelected
                                        ? 'border-[#BD7D22] bg-[#BD7D22]/15 text-[#8F5C14]'
                                        : 'border-[#DDD3BD] bg-white/80 text-[#625949]'
                                  }`}
                                >
                                  {bridge.id === 'language-intelligence'
                                    ? 'Language layer'
                                    : 'Multimodal layer'}
                                </span>
                              );
                            })}
                          </div>
                        )}
                      </button>

                      {index < ECOSYSTEM_LAYERS.length - 1 && (
                        <div className="flex justify-center py-1.5" aria-hidden="true">
                          <ArrowDown className="h-4 w-4 text-[#BD7D22]" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Cross-cutting capability rails spanning across the layers */}
              <div className="flex flex-col gap-4">
                <p className="md:hidden font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#625949] pt-2">
                  Cross-Cutting Capabilities (Span Multiple Layers)
                </p>
                {CROSS_CUTTING_NODES.map((node) => {
                  const isSelected = selectedId === node.id;
                  const Icon =
                    node.id === 'language-intelligence' ? MessageSquareText : Eye;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      aria-pressed={isSelected}
                      className={`flex-1 flex flex-col justify-between rounded-2xl border-2 border-dashed p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
                        isSelected
                          ? 'bg-[#084145] border-[#BD7D22] text-white shadow-[0_14px_28px_-16px_rgba(8,65,69,0.5)]'
                          : 'bg-[#FDF6ED] border-[#BD7D22]/55 text-[#0B2326] hover:border-[#BD7D22] hover:bg-[#FAF5EB]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                              isSelected
                                ? 'bg-white/10 border-white/20 text-[#E7C280]'
                                : 'bg-white border-[#E7DEC8] text-[#084145]'
                            }`}
                          >
                            <Icon className="h-4.5 w-4.5" strokeWidth={1.7} />
                          </span>
                          <span
                            className={`font-mono-tech text-[10px] uppercase tracking-[0.1em] ${
                              isSelected ? 'text-[#E7C280]' : 'text-[#8F5C14]'
                            }`}
                          >
                            Cross-cutting
                          </span>
                        </div>
                        <h3
                          className={`mt-4 font-editorial font-normal text-[21px] leading-snug ${
                            isSelected ? 'text-white' : 'text-[#0B2326]'
                          }`}
                        >
                          {node.label}
                        </h3>
                        <p
                          className={`mt-2 text-[13px] leading-relaxed ${
                            isSelected ? 'text-white/80' : 'text-[#4B4437]'
                          }`}
                        >
                          {node.shortDesc}
                        </p>
                      </div>

                      <div
                        className={`mt-4 pt-3 border-t text-[11.5px] font-mono-tech ${
                          isSelected
                            ? 'border-white/15 text-[#E7C280]'
                            : 'border-[#E7DEC8] text-[#625949]'
                        }`}
                      >
                        Spans {node.spansLayerIds.length} of 6 layers
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Dynamic Detail Inspector Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-[88px]">
            <div className="rounded-3xl border border-[#E7DEC8] bg-[#FDF6ED] p-6 sm:p-8 shadow-[0_14px_34px_-24px_rgba(8,65,69,0.2)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                  {selectedCrossCutting
                    ? 'Cross-Cutting Capability'
                    : `Ecosystem Layer ${activeDetail.order} of 06`}
                </span>
              </div>

              <h3 className="mt-2 font-editorial font-normal text-[28px] sm:text-[32px] leading-[1.15] text-[#0B2326]">
                {activeDetail.label}
              </h3>

              {selectedCrossCutting && (
                <p className="mt-2 rounded-xl border border-[#BD7D22]/30 bg-white/80 px-3.5 py-2 text-[12.5px] font-medium text-[#8F5C14]">
                  {selectedCrossCutting.spansSummary}
                </p>
              )}

              <div className="mt-5 space-y-5">
                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#084145]">
                    What happens
                  </p>
                  <p className="mt-1.5 text-[14.5px] leading-[1.62] text-[#313E3E]">
                    {activeDetail.whatHappens}
                  </p>
                </div>

                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#084145]">
                    Why it matters
                  </p>
                  <p className="mt-1.5 text-[14.5px] leading-[1.62] text-[#313E3E]">
                    {activeDetail.whyItMatters}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="rounded-2xl border border-[#E7DEC8] bg-white p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#625949]">
                      What goes in
                    </p>
                    <ul className="mt-2.5 space-y-2 text-[13px] leading-snug text-[#313E3E]">
                      {activeDetail.inputs.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#BD7D22] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#E7DEC8] bg-white p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#084145]">
                      What comes out
                    </p>
                    <ul className="mt-2.5 space-y-2 text-[13px] leading-snug text-[#313E3E]">
                      {activeDetail.outputs.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[#084145] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E7DEC8]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#625949]">
                    Connected capabilities
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeDetail.connectedSlugs.map((slug) => (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => onOpenCapability(slug)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#084145]/30 bg-white hover:bg-[#084145] hover:text-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#084145] transition-colors"
                      >
                        <span>{resolveCapabilityName(slug)}</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
