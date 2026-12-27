"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, Bookmark, Folder, Link2, Pin, Search, X } from "lucide-react";
import styles from "./product.module.css";

const chats = [
  { name: "Product launch checklist", tag: "planning", folder: "Work", color: "#d5f4e5", links: [1, 2] },
  { name: "Customer interview notes", tag: "research", folder: "Work", color: "#ebe6ff", links: [0] },
  { name: "Landing page ideas", tag: "design", folder: "Ideas", color: "#ffedcf", links: [0] },
];

export default function LibraryDemo() {
  const [query, setQuery] = useState("");
  const [folder, setFolder] = useState("All chats");
  const [selected, setSelected] = useState<number | null>(null);
  const [pins, setPins] = useState([0]);
  const visible = chats.map((_, id) => id).filter(id =>
    (folder === "All chats" || chats[id].folder === folder) &&
    chats[id].name.toLowerCase().includes(query.trim().toLowerCase())
  ).sort((a, b) => Number(pins.includes(b)) - Number(pins.includes(a)));

  return (
    <section aria-label="Interactive sample library" className={styles.stage}>
      <div className={styles.panel}>
        <div className="mb-5 flex items-center justify-between">
          <span className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <Image src="/chatvault/icon.png" alt="" width={27} height={27} /> ChatVault
          </span>
          <span className="text-[11px] font-medium text-[#507067]">Interactive demo</span>
        </div>
        {selected === null ? (
          <>
            <label className="flex items-center gap-2.5 rounded-xl border border-[#dce6e1] px-3 text-[#58726a] focus-within:ring-2 focus-within:ring-emerald-600">
              <Search size={17} />
              <input aria-label="Search sample titles" type="search" value={query} onChange={e => setQuery(e.target.value)}
                placeholder="Search titles" className="h-10 w-full min-w-0 bg-transparent text-sm outline-none! placeholder:text-[#627a73]" />
            </label>
            <div className="my-4 flex gap-1.5">
              {["All chats", "Work", "Ideas"].map(name => (
                <button key={name} aria-pressed={name === folder} onClick={() => setFolder(name)}
                  className="flex items-center gap-1.5 rounded-lg bg-[#f4f6f5] px-2 py-2 text-xs font-medium aria-pressed:bg-[#116653] aria-pressed:text-white sm:px-3">
                  {name === "All chats" ? <Bookmark size={13} /> : <Folder size={13} />} {name}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              {visible.map(id => (
                <div key={id} className={styles.row}>
                  <button className="flex-1 text-left" onClick={() => setSelected(id)} aria-label={`View connections for ${chats[id].name}`}>
                    <span className="block font-medium">{chats[id].name}</span>
                    <span className="mt-1.5 flex items-center gap-3 text-[11px] text-[#405952]">
                      <span className="rounded-md px-1.5 py-0.5" style={{ backgroundColor: chats[id].color }}>#{chats[id].tag}</span>
                      <span className="flex items-center gap-1"><Link2 size={14} /> {chats[id].links.length}</span>
                    </span>
                  </button>
                  <button className="rounded-lg p-2.5 text-[#63827b] hover:bg-[#edf6f2] aria-pressed:text-[#116653]"
                    aria-label={`Pin ${chats[id].name}`} aria-pressed={pins.includes(id)}
                    onClick={() => setPins(pins.includes(id) ? pins.filter(pin => pin !== id) : [...pins, id])}>
                    <Pin size={17} fill={pins.includes(id) ? "currentColor" : "none"} />
                  </button>
                </div>
              ))}
              {!visible.length && <button className="flex items-center gap-2 py-6 text-sm" onClick={() => { setQuery(""); setFolder("All chats"); }}>No matches. Clear filters <X size={16} /></button>}
            </div>
          </>
        ) : (
          <>
            <button onClick={() => setSelected(null)} className="flex items-center gap-1.5 text-sm text-[#116653]"><ArrowLeft size={15} /> My library</button>
            <h2 className="my-5 text-2xl">{chats[selected].name}</h2>
            <p className="mb-3 text-xs text-[#526e63]">Related conversations</p>
            {chats[selected].links.map(id => (
              <button key={id} className={styles.row + " w-full justify-start gap-3 text-left"} onClick={() => setSelected(id)}>
                <Link2 size={18} /> {chats[id].name}
              </button>
            ))}
          </>
        )}
      </div>
    </section>
  );
}
