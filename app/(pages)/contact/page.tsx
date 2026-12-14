import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import BackgroundParadogs from "@/components/BackgroundParadogs";
import ContactActions from "@/components/ContactActions";
import PageHeading from "@/components/PageHeading";
import { ABOUT_BG_IMAGES } from "@/lib/aboutBackgroundImages";
import { CONTACT_INFORMATION, CONTACT_SERVICES } from "@/lib/contact";

export const metadata: Metadata = {
  title: "CONTACT | ぱらどっぐ × Palantir",
  description: "ぱらどっぐへのお仕事のご依頼・コラボレーションのご相談窓口。",
};

export default function ContactPage() {
  return (
    <>
      <BackgroundParadogs
        imagePaths={ABOUT_BG_IMAGES}
        count={12}
        placementMode="collisionFree"
        sizeScale={1.08}
        mobileSizeScale={0.6}
        densityMultiplier={0.5}
        layoutPreset="organic"
        minCountMobile={3}
        maxCount={12}
        maxCountMobile={5}
        containWithinViewport
        avoidSelector="[data-background-avoid], header"
        seed={20261214}
      />
      <main className="relative z-10 min-h-[100dvh] pt-16">
        <div data-background-avoid>
          <PageHeading title="CONTACT" subtitle="Work with me" />
        </div>
        <div className="mx-auto w-[92%] max-w-4xl pb-20 pt-6 md:pb-32 md:pt-20">
          <article
            aria-labelledby="contact-title"
            data-background-avoid
            className="rounded-[2rem] bg-white/95 px-[clamp(16px,3vw,32px)] py-[clamp(20px,3vw,32px)] shadow-[0_8px_40px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.04)] md:rotate-[4deg]"
          >
            <div className="grid grid-cols-[minmax(0,1fr)_76px] items-center gap-4 md:grid-cols-[minmax(0,1fr)_160px] md:gap-8">
              <div>
                <h2 id="contact-title" className="text-[clamp(15px,2.1vh,20px)] font-semibold text-gray-800">お仕事のご相談</h2>
                <p className="mt-3 text-sm leading-relaxed text-gray-600 md:text-base">
                  むずかしい情報を、わかりやすく、伝わる形に。
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 md:text-base">
                  お仕事のご依頼やコラボレーションのご相談はこちらへ。<br className="hidden md:block" />
                  内容やご希望を添えて、お気軽にご連絡ください。
                </p>
              </div>
              <div className="relative aspect-[5/6] w-full">
                <Image
                  src="/assets/paradog/contact/financial-analyst.png"
                  alt=""
                  fill
                  sizes="(min-width: 768px) 160px, 76px"
                  loading="eager"
                  className="object-contain"
                />
              </div>
            </div>

            <section aria-labelledby="contact-services" className="mt-6">
              <h3 id="contact-services" className="text-sm font-semibold text-gray-800">ご相談内容</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {CONTACT_SERVICES.map((service) => (
                  <li key={service} className="rounded-full border border-gray-200 bg-gray-50/60 px-3 py-1.5 text-xs leading-relaxed text-gray-600 md:text-sm">{service}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="contact-email" className="mt-6 border-t border-gray-100 pt-6">
              <h3 id="contact-email" className="mb-3 text-xs font-medium tracking-[0.12em] text-gray-400">EMAIL</h3>
              <ContactActions email={CONTACT_INFORMATION.email} />
            </section>

            <div className="mt-6 grid gap-6 border-t border-gray-100 pt-6 md:grid-cols-2 md:gap-10">
              <section aria-labelledby="contact-brief">
                <h3 id="contact-brief" className="text-sm font-semibold text-gray-800">ご相談の際に</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">わかる範囲で、以下をお知らせください。</p>
                <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-relaxed text-gray-600 marker:text-gray-400">
                  <li>会社名・お名前</li>
                  <li>ご依頼・ご相談の内容</li>
                  <li>希望時期・ご予算の目安</li>
                  <li>参考URL・補足資料など</li>
                </ul>
              </section>
              <section aria-labelledby="contact-information">
                <h3 id="contact-information" className="text-sm font-semibold text-gray-800">連絡先情報</h3>
                <dl className="mt-3 space-y-3 text-sm leading-relaxed">
                  <div>
                    <dt className="text-xs text-gray-400">窓口</dt>
                    <dd className="mt-1 text-gray-600">{CONTACT_INFORMATION.displayName}</dd>
                  </div>
                  {CONTACT_INFORMATION.officeAddress && (
                    <div>
                      <dt className="text-xs text-gray-400">連絡先住所</dt>
                      <dd className="mt-1 whitespace-pre-line break-words text-gray-600">{CONTACT_INFORMATION.officeAddress}</dd>
                    </div>
                  )}
                </dl>
              </section>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-gray-500">本サイトは非公式ファンサイトです。Palantirの公式窓口ではありません。</p>
            <Link href="/about" className="mt-5 inline-flex min-h-11 items-center rounded-full border border-gray-200 px-5 py-2 text-sm text-gray-600 transition-colors hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-500">ABOUT</Link>
          </article>
        </div>
      </main>
    </>
  );
}
