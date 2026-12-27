import Link from "next/link";
import { Article } from "../Article";
import { pageMetadata, storeUrl } from "../product";

export const metadata = pageMetadata("/support", "ChatVault Support & FAQ | SimpliTechie",
  "Get started with ChatVault, fix save and shortcut issues, link chats, and back up or restore your library.");

export default function Support() {
  return (
    <Article title="Support & FAQ" intro="Get started with ChatVault for desktop Chrome 116 or later. You’ll need access to your original ChatGPT conversations to reopen them.">
      <h2>Save your first chat</h2>
      <p>{storeUrl ? <a href={storeUrl}>Install ChatVault from the Chrome Web Store.</a> : "The Chrome Web Store release is coming soon. These steps apply once ChatVault is installed."}</p>
      <ol>
        <li>Pin ChatVault from Chrome’s Extensions menu. Refresh any ChatGPT tabs that were open during installation.</li>
        <li>Open an existing conversation on <a href="https://chatgpt.com/">chatgpt.com</a>. Choose the ChatVault toolbar icon and select <strong>Save current chat</strong>.</li>
        <li>Choose <strong>Open library</strong> to see all bookmarks. Use <strong>Organize</strong> to assign a folder or tags.</li>
      </ol>
      <h2>Frequently asked questions</h2>
      <details>
        <summary>Why can’t I save the current tab?</summary>
        <p>Open a regular conversation with its own chatgpt.com address. A blank chat, temporary chat or shared preview won’t work. Check ChatVault’s site access for chatgpt.com in Chrome and refresh the page. If history buttons are missing, try saving from the toolbar or side panel.</p>
      </details>
      <details>
        <summary>How do I use the keyboard shortcuts?</summary>
        <p>Try <kbd>Alt + Shift + S</kbd> to save and <kbd>Alt + Shift + L</kbd> to open the library. Chrome may assign different keys. Open <code>chrome://extensions/shortcuts</code> to check or change them.</p>
      </details>
      <details>
        <summary>How do I connect two chats?</summary>
        <p>Choose the chain icon beside a saved chat and select <strong>Link existing</strong>. Choose Parent, Child or Related. Related works in both directions. Use <strong>New linked chat</strong> to start a fresh branch. Connections never transfer messages or context.</p>
      </details>
      <details>
        <summary>What if a new chat didn’t link?</summary>
        <p>Pending links expire after 15 minutes or a browser restart. Keep the new conversation active, open the parent’s chain icon in the side panel, then choose <strong>Children → Link current chat as child</strong>. Check the title before confirming.</p>
      </details>
      <details>
        <summary>Why is a bookmark missing or inaccessible?</summary>
        <p>Check your Chrome profile, open the full library, clear search and tag filters, and check Trash. The toolbar shows only three pinned or recent entries. If a saved link won’t open, check which ChatGPT account has access to the original conversation.</p>
      </details>
      <details>
        <summary>How can I move my library to another profile?</summary>
        <p>Choose <strong>Backup and restore → Export current library</strong>. Transfer the unencrypted JSON file securely. In the new profile, open Backup and restore, select the file, review the preview and confirm. The file limit is 10 MiB including Trash.</p>
        <p><strong>Restoring replaces the entire destination library.</strong> Export a copy of that library first if you need to keep it. There is no cloud recovery or automatic sync.</p>
      </details>
      <details>
        <summary>How do I remove saved information?</summary>
        <p>Follow the <Link href="/chatvault/data-deletion">deletion guide</Link> for bookmarks, Trash, folders and backups. See the <Link href="/chatvault/privacy">privacy policy</Link> for what stays in Chrome.</p>
      </details>
      <h2>Report a problem</h2>
      <p>Include the Chrome and ChatVault versions shown in your browser, your operating system, the steps you tried and what happened. Redact personal details and conversation titles from screenshots.</p>
    </Article>
  );
}
