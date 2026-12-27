import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, BookmarkPlus, FolderSearch, GitFork, ShieldCheck } from "lucide-react";
import { pageMetadata, storeUrl } from "./product";
import LibraryDemo from "./LibraryDemo";
import styles from "./product.module.css";

export const metadata = pageMetadata("", "ChatVault – Organize ChatGPT conversations in Chrome",
  "Save, organize and connect ChatGPT conversation links in a searchable library that stays in your Chrome profile.");

const steps = [
  { Icon: BookmarkPlus, title: "Save a conversation", text: "Open a chat and choose Save current chat in the toolbar. You can also use the bookmark button beside a chat in your history." },
  { Icon: FolderSearch, title: "Find it by project", text: "Open the side panel to rename a chat, pin it or file it in a folder. Search by title and combine tags to narrow the results." },
  { Icon: GitFork, title: "Connect the follow-ups", text: "Use the chain icon to link a related conversation or start a new branch. You can follow the connections without copying messages between chats." },
];

export default function ChatVault() {
  return (
    <>
      <div className={styles.wrap}>
        <section className={styles.hero}>
          <div>
            <div className="mb-6 flex items-center gap-2.5 text-sm font-medium text-[#36574e]">
              <span className={styles.chrome} /> Chrome extension
            </div>
            <h1>A home for your<br /><em>ChatGPT chats.</em></h1>
            <p className="mt-6 max-w-[445px] text-lg leading-relaxed text-[#4a635b] sm:text-xl">
              Save the conversations you want to revisit. ChatVault keeps your links, folders and tags in one searchable Chrome side panel.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm font-medium">
              {storeUrl ? (
                <a href={storeUrl} className={styles.primary}>Add to Chrome <ArrowUpRight size={17} /></a>
              ) : (
                <a href="#guide" className={styles.primary}>See how it works <ArrowDown size={17} /></a>
              )}
              <Link className="inline-flex items-center gap-1" href="/chatvault/privacy">Privacy policy <ArrowUpRight size={16} /></Link>
            </div>
            <p className="mt-5 text-[13px] text-[#526e63]">{!storeUrl && "Coming to the Chrome Web Store · "}Chrome 116+</p>
          </div>
          <LibraryDemo />
        </section>
        <section className="scroll-mt-6 border-t border-[#163b31]/15 py-16 md:py-24" id="guide">
          <h2 className="text-4xl sm:text-5xl">How it works</h2>
          <div className="mt-10 grid gap-9 md:grid-cols-3 md:gap-12">
            {steps.map(({ Icon, title, text }) => (
              <div key={title}>
                <Icon size={28} strokeWidth={1.6} color="#116653" />
                <h3 className="mt-5 text-[22px]">{title}</h3>
                <p className="mt-2 leading-7 text-[#4a635b]">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {["library", "links"].map((name, index) => (
              <a key={name} href={`/chatvault/${name}.png`} target="_blank" rel="noopener noreferrer" className="group">
                <Image src={`/chatvault/${name}.png`} width={1280} height={800} unoptimized
                  alt={index ? "Dark mode showing the parents, children and related chats for a launch checklist" : "Light mode showing the library, folders, pinned chats and tags"}
                  className="w-full rounded-2xl" />
                <span className="mt-3 flex items-center gap-1 text-sm font-medium group-hover:underline">
                  {index ? "View conversation links" : "View the library"} <ArrowUpRight size={15} />
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
      <section className="bg-[#103f34] px-6 py-16 text-center text-white md:py-24">
        <ShieldCheck className="mx-auto text-[#a0ebba]" size={36} />
        <h2 className="mt-5 text-3xl sm:text-5xl">Your library stays in Chrome.</h2>
        <p className="mx-auto my-6 max-w-xl leading-7 text-[#cbe7dd]">
          ChatVault saves links and titles in your browser profile. It never reads your prompts or responses. You can export a backup or delete your bookmarks at any time.
        </p>
        <Link className="inline-flex items-center gap-1.5 font-medium text-[#a0ebba]" href="/chatvault/privacy">Read the privacy policy <ArrowUpRight size={17} /></Link>
      </section>
    </>
  );
}
