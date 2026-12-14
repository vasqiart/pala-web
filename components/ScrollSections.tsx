"use client";

import type { PageSections } from "@/lib/sections";
import type { SectionItem } from "@/lib/sections";
import RotatingCard from "./RotatingCard";
import SharePriceCard from "./SharePriceCard";
import ValuationCard from "./ValuationCard";
import EarningsSummaryCard from "./EarningsSummaryCard";
import PageHeading from "./PageHeading";

type Props = {
  sections: PageSections;
  /** TOP のとき true（FV 分のスペーサーを表示）。他ページでは false */
  topSpacer?: boolean;
  /** サブページ用。指定時は main 先頭にタイトルブロックを表示（崩れ防止） */
  pageTitle?: string;
  pageSubtitle?: string;
  /** true のとき各カード外枠に data-about-card を付与（背景配置の禁止領域取得用・見た目は不変） */
  markCardsForBackground?: boolean;
};

const EARNINGS_CARD_IDS = new Set([
  "earnings-snapshot",
  "earnings-archive",
  "guidance-snapshot",
  "guidance-archive",
]);

export default function ScrollSections({
  sections,
  topSpacer = true,
  pageTitle,
  pageSubtitle,
  markCardsForBackground = false,
}: Props) {
  return (
    <main
      className="relative min-h-[100dvh] md:min-h-screen w-full pt-16"
      style={{ zIndex: 10 }}
    >
      {topSpacer && (
        <div className="h-[100dvh] md:h-screen w-full shrink-0" aria-hidden />
      )}
      {!topSpacer && pageTitle && (
        <PageHeading title={pageTitle} subtitle={pageSubtitle} />
      )}
      <div className="page-card-content page-card-stack pb-20 md:pb-24">
      {sections.map((section, index) => {
        const isEarningsCard = EARNINGS_CARD_IDS.has(section.id);
        const isEarningsArchive = section.id.endsWith("-archive");
        const isContentSizedGuidance = section.id === "guidance-snapshot";

        return (
          <section
            key={section.id}
            className="flex items-start justify-center px-4 md:px-6"
          >
            <div
              className={
                isContentSizedGuidance
                  ? "h-auto w-[92%] max-w-[1120px]"
                  : isEarningsArchive
                  ? "h-[calc(100svh-104px)] min-h-[420px] max-h-[720px] w-[calc(100%-12px)] max-w-[1120px] md:h-[min(620px,calc(100vh-190px))] md:min-h-[min(620px,calc(100vh-190px))] md:max-h-[620px] md:w-[92%]"
                  : isEarningsCard
                  ? "w-[92%] max-w-[1120px] h-auto min-h-[min(620px,calc(100dvh-190px))] md:min-h-[min(620px,calc(100vh-190px))] md:h-[min(620px,calc(100vh-190px))] md:max-h-[620px]"
                  : "w-[92%] max-w-4xl sm:w-[90%]" +
                    (section.id.startsWith("company-") ? " h-auto" : "") +
                    (markCardsForBackground && index === 0 ? " translate-x-3 md:translate-x-0" : "")
              }
              {...(markCardsForBackground ? { "data-about-card": "" } : {})}
            >
              {section.id === "price" ? (
                <SharePriceCard {...(section as SectionItem)} />
              ) : section.id === "valuation" ? (
                <ValuationCard {...(section as SectionItem)} />
              ) : isEarningsCard ? (
                <EarningsSummaryCard {...(section as SectionItem)} />
              ) : (
                <RotatingCard {...section} />
              )}
            </div>
          </section>
        );
      })}
      </div>
    </main>
  );
}
