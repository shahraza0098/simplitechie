import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { email } from "./product";
import styles from "./product.module.css";

const nav = [
  ["Overview", "/chatvault"],
  ["How it works", "/chatvault#guide"],
  ["Privacy", "/chatvault/privacy"],
  ["Support", "/chatvault/support"],
];

function Brand() {
  return (
    <Link href="/chatvault" className="inline-flex items-center gap-2.5 text-[22px] font-semibold tracking-[-0.05em]">
      <Image src="/chatvault/icon.png" alt="" width={36} height={36} />
      ChatVault
    </Link>
  );
}

export const metadata = { icons: { icon: "/chatvault/icon.png" } };

export default function ChatVaultLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <header className="border-b border-[#153c32]/10">
        <div className={styles.wrap + " flex flex-wrap items-center justify-between gap-y-4 py-5"}>
          <Brand />
          <nav aria-label="ChatVault" className="order-last flex w-full justify-between gap-2 text-[13px] font-medium text-[#395b52] md:order-none md:w-auto md:gap-9 md:text-sm">
            {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <Link href="/apps" className="inline-flex items-center gap-1.5 text-sm font-medium">
            SimpliTechie <ArrowUpRight size={16} />
          </Link>
        </div>
      </header>
      {children}
      <footer className="border-t border-[#153c32]/10 bg-[#f2f7f3]">
        <div className={styles.wrap + " grid gap-9 py-14 text-sm sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]"}>
          <div>
            <Brand />
            <p className="mt-4 max-w-sm leading-6 text-[#47635c]">
              An independent Chrome extension by <Link href="/">SimpliTechie</Link>. ChatVault is unaffiliated with OpenAI.
            </p>
          </div>
          <nav aria-label="Resources" className="flex flex-col items-start gap-3">
            <strong>Resources</strong>
            <Link href="/chatvault#guide">How it works</Link>
            <Link href="/chatvault/support">Support &amp; FAQ</Link>
            <a href={`mailto:${email}`}>{email}</a>
          </nav>
          <nav aria-label="Policies" className="flex flex-col items-start gap-3">
            <strong>Policies</strong>
            <Link href="/chatvault/privacy">Privacy policy</Link>
            <Link href="/chatvault/data-deletion">Delete your data</Link>
            <Link href="/chatvault/terms">Terms of use</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
