import Link from "next/link";
import { Article } from "../Article";
import { pageMetadata } from "../product";

export const metadata = pageMetadata("/data-deletion", "Delete ChatVault data | SimpliTechie",
  "Remove local bookmarks and links, manage Trash, and delete backups or your ChatVault library.");

export default function DataDeletion() {
  return (
    <Article title="Delete your data" intro="ChatVault has no account to close. You control your saved data from the Chrome profile where you installed the extension.">
      <h2>Delete a saved conversation link</h2>
      <ol>
        <li>Open ChatVault and select <strong>Open library</strong>.</li>
        <li>Find the bookmark and select <strong>Organize → Move to Trash</strong>.</li>
        <li>Open <strong>Trash</strong> in the side panel header. Choose <strong>Delete permanently</strong> and confirm to remove the bookmark and its local connections.</li>
      </ol>
      <p>Items stay in Trash until you remove them. Choose <strong>Restore</strong> if you change your mind before permanent deletion. Deleting a bookmark leaves the original conversation in ChatGPT.</p>
      <h2>Remove folders, tags or connections</h2>
      <ul>
        <li>Use the pencil beside a folder and delete it. Its contents move up one level.</li>
        <li>Choose <strong>Filter and sort → Manage tags</strong>, select a tag and use <strong>Delete tag</strong>. This removes the tag from bookmarks, including those in Trash.</li>
        <li>Open the chain icon and select the broken chain beside a connected chat to unlink it while keeping both bookmarks.</li>
      </ul>
      <h2>Remove the extension and local library</h2>
      <p>Check that you are in the right Chrome profile. All ChatGPT accounts in that profile share the library. If you want a copy, use <strong>Backup and restore → Export current library</strong> first.</p>
      <p>Open <code>chrome://extensions</code> in Chrome, find ChatVault, choose <strong>Remove</strong> and confirm. Treat this as permanent. SimpliTechie cannot recover your local library. Repeat for any other profiles where you installed ChatVault.</p>
      <h2>Delete backup copies separately</h2>
      <p>Find any exported ChatVault JSON files in Downloads and other locations where you saved or synced them. Delete unwanted copies, including any in your device’s recycle bin. Restoring an older backup can bring deleted bookmarks back.</p>
      <p>See the <Link href="/chatvault/privacy">privacy policy</Link> for details about temporary data and information shown on ChatGPT.</p>
    </Article>
  );
}
