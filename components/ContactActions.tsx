"use client";

import { useState } from "react";
import { getContactMailto } from "@/lib/contact";

export default function ContactActions({ email }: { email: string | null }) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyEmail() {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  if (!email) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 px-4 py-5">
        <p className="text-sm text-gray-500">メールアドレスは確認待ちです。</p>
        <p className="mt-1 text-xs leading-relaxed text-gray-400">ローカル確認用です。正式な連絡先を設定してから公開します。</p>
      </div>
    );
  }

  return (
    <div>
      <a
        href={getContactMailto(email)}
        className="inline-flex min-h-11 items-center justify-center rounded-full bg-gray-800 px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-500"
      >
        メールで相談する
      </a>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <a href={`mailto:${email}`} className="min-w-0 break-all text-sm text-gray-600 underline decoration-gray-300 underline-offset-4 hover:text-gray-800">
          {email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-gray-200 px-4 py-2 text-xs text-gray-600 transition-colors hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-500"
        >
          {copyStatus === "copied" ? "コピーしました" : "アドレスをコピー"}
        </button>
      </div>
      <p role="status" aria-live="polite" className="mt-1 text-xs leading-relaxed text-gray-500">
        {copyStatus === "error"
          ? "コピーできませんでした。メールアドレスを選択してコピーしてください。"
          : copyStatus === "copied"
            ? "メールアドレスをコピーしました。"
            : "メールアプリが開かない場合は、アドレスをコピーしてご利用ください。"}
      </p>
    </div>
  );
}
