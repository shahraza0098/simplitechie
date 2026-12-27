import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { email } from "./product";
import styles from "./product.module.css";

export function Article({ title, intro, children }: {
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <article className={styles.article}>
      <Link href="/chatvault" className="inline-flex items-center gap-2 text-sm"><ArrowLeft size={16} /> ChatVault</Link>
      <h1>{title}</h1>
      <p className="text-xl">{intro}</p>
      {children}
      <aside className="mt-12 rounded-2xl bg-[#e5f5eb] p-6">
        <strong>Contact SimpliTechie</strong>
        <p>Send ChatVault support or privacy questions to <a href={`mailto:${email}?subject=ChatVault`}>{email}</a>. Leave out chat links, messages, credentials and backup files.</p>
      </aside>
    </article>
  );
}
