/** Public CONTACT information only. Confirm details before publishing. */
type ContactInformation = {
  displayName: string;
  email: string | null;
  officeAddress: string | null;
};

export const CONTACT_INFORMATION: ContactInformation = {
  displayName: "ぱらどっぐ",
  email: "contact@pltrdog.com",
  officeAddress: null,
};

/** Inquiry categories based on the site's existing original work. */
export const CONTACT_SERVICES = [
  "資料・図解制作",
  "解説コンテンツ制作",
  "取材・対談・コラボレーション",
] as const;

export function getContactMailto(email: string): string {
  const subject = "お仕事のご相談｜ぱらどっぐ";
  const body = [
    "会社名・お名前：",
    "ご依頼・ご相談の内容：",
    "希望時期：",
    "ご予算の目安：",
    "参考URL・補足：",
  ].join("\n\n");
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
