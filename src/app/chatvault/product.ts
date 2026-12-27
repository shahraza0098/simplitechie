import type { Metadata } from "next";

export const email = "support@simplitechie.com";
export const storeUrl = process.env.CHATVAULT_STORE_URL?.trim();
const home = "https://simplitechie.com/chatvault";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = home + path;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, siteName: "ChatVault",
      images: [{ url: home + "/library.png", width: 1280, height: 800, alt: "ChatVault library in Chrome" }],
    },
  };
}
