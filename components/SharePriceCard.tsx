"use client";

import type { SectionItem } from "@/lib/sections";
import FeatureCardShell from "@/components/cards/FeatureCardShell";
import TVSingleQuote from "@/components/TVSingleQuote";
import TVChart from "@/components/TVChart";

type Props = SectionItem;

export default function SharePriceCard({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
}: Props) {


  return (
    <div>
      <div
        className="h-full w-full min-w-0 overflow-hidden rounded-[2rem] bg-white/95 md:min-w-[640px]"
        style={{
          boxShadow: "0 8px 40px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)",
        }}
      >
        <FeatureCardShell
          title={title}
          subtitle={subtitle}
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[auto_1fr]">
            <div className="relative flex h-[240px] min-w-0 shrink-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white/40 p-4" style={{ width: "100%" }} data-share-price-left-card>
              <div className="flex min-h-0 w-full flex-1 items-center justify-center">
                <div className="flex h-[200px] w-full max-w-full flex-col overflow-hidden" data-share-price-widget-frame>
                  <div className="min-h-0 w-full flex-1">
                    <TVSingleQuote className="h-full w-full min-h-0" />
                  </div>
                  <p className="shrink-0 pt-1 text-center text-xs text-gray-500">
                    ※この株価は15分遅れなので参考程度にお頼み申す
                  </p>
                </div>
              </div>
            </div>
            <div className="min-h-[240px] min-w-0 overflow-hidden" style={{ width: "100%" }}>
              <TVChart height={240} className="h-[240px] w-full" />
            </div>
          </div>
        </FeatureCardShell>
      </div>
    </div>
  );
}
