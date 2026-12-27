import Link from "next/link";
import { Article } from "../Article";
import { pageMetadata } from "../product";

export const metadata = pageMetadata("/privacy", "ChatVault Privacy Policy | SimpliTechie",
  "How ChatVault handles ChatGPT conversation links, browser permissions, local storage, backups and deletion.");

export default function Privacy() {
  return (
    <Article title="Privacy policy" intro="ChatVault stores the ChatGPT links you save in your Chrome profile. SimpliTechie has no server copy of your library.">
      <p>ChatVault 1.0.0 · Effective December 27, 2026</p>
      <h2>What the extension uses and why</h2>
      <p>SimpliTechie provides ChatVault to help you save, organize, connect and reopen ChatGPT conversations. You can use it without a ChatVault account.</p>
      <ul>
        <li><strong>Conversation information.</strong> ChatVault checks ChatGPT tab addresses and titles to recognize supported chats, show saved status and update placeholder titles. It compares visible history link IDs with saved bookmarks to display controls. Saving from a history row uses its title and address.</li>
        <li><strong>Your library.</strong> A saved bookmark contains the conversation ID, canonical URL, original title, any custom title, dates, order, pin and Trash status. ChatVault also stores folders, tags, connections between chats and display preferences. Titles, labels and URLs can reveal sensitive information.</li>
        <li><strong>Linked chats.</strong> When you start a linked chat, ChatVault temporarily tracks the tab, parent bookmark, navigation and whether you use the send control or press Enter. That lets it recognize the new conversation and connect the two bookmarks.</li>
      </ul>
      <p>ChatVault does not read or store your prompts, responses, passwords, cookies or authentication tokens.</p>
      <h2>Chrome permissions</h2>
      <ul>
        <li><strong>Side panel (sidePanel)</strong> opens the library alongside your tabs for search, organization and recovery.</li>
        <li><strong>Storage (storage)</strong> keeps the pending link in Chrome session storage while the background worker is inactive.</li>
        <li><strong>Site access (https://chatgpt.com/*)</strong> lets ChatVault check the conversation information above, add history controls and folder shortcuts, and detect navigation and send actions for linked chats.</li>
      </ul>
      <h2>Storage, visibility and sharing</h2>
      <p>The library lives in the extension’s local IndexedDB database. ChatVault has no cloud sync, analytics, advertising or remote library service. SimpliTechie does not upload, sell or share your library, use it for advertising or use it to train models.</p>
      <p>Opening a saved link or starting a new chat takes you to ChatGPT, where <a href="https://openai.com/policies/privacy-policy/">OpenAI’s privacy policy</a> applies. The ChatGPT page can display saved status, bookmark titles, folder names, link counts and a linked chat’s parent title. These details may be visible to the site and anyone viewing your screen.</p>
      <p>To hide folders, turn off <strong>Show folders in ChatGPT</strong> in Settings. History save buttons remain. ChatGPT accounts that use the same Chrome profile share a library. Use separate browser profiles to keep libraries separate.</p>
      <h2>How long data stays</h2>
      <p>Saved items remain until you permanently delete them, replace your library or remove extension data. Trash has no automatic expiry. Short-lived records prevent duplicate changes and are cleared on later writes after they expire.</p>
      <p>Pending links expire after 15 minutes. ChatVault clears them on completion, cancellation, tab closure or when it checks for stale links. Restarting Chrome or reloading the extension ends pending links.</p>
      <h2>Your choices and backups</h2>
      <p>Use the side panel to review, rename, organize or <Link href="/chatvault/data-deletion">permanently delete saved data</Link>. These actions leave your original ChatGPT conversations unchanged.</p>
      <p>Exporting creates an <strong>unencrypted JSON file</strong> that includes Trash, links, titles, folders, tags and settings. Protect the file and delete unwanted copies yourself. Restoring a backup replaces your local library. Uninstalling ChatVault can erase local data but leaves downloaded copies in place.</p>
      <h2>Support requests</h2>
      <p>If you email us, we receive your email address and the details you send through our email provider. We use them to respond to your request. The extension never attaches your library automatically.</p>
    </Article>
  );
}
