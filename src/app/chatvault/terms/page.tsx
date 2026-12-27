import Link from "next/link";
import { Article } from "../Article";
import { pageMetadata } from "../product";

export const metadata = pageMetadata("/terms", "ChatVault Terms of Use | SimpliTechie",
  "Terms for using ChatVault, including access to ChatGPT, local data and backups.");

export default function Terms() {
  return (
    <Article title="Terms of use" intro="These terms apply when you use ChatVault, an independent Chrome extension provided by SimpliTechie.">
      <p>Effective December 27, 2026</p>
      <h2>Using ChatVault</h2>
      <p>Use ChatVault to organize links to conversations you have permission to access. Respect other people’s privacy, applicable laws and the terms of the services you use. Do not use the extension to bypass access controls.</p>
      <h2>ChatGPT access</h2>
      <p>ChatVault is independent of OpenAI. ChatGPT and Chrome belong to their respective owners. A saved link does not grant access to a conversation or preserve its contents. To reopen it, you still need access through ChatGPT. Changes to ChatGPT or Chrome may affect features or availability.</p>
      <h2>Your library and backups</h2>
      <p>You control your local library. Protect your browser profile and exported files, especially on shared devices. Backups are unencrypted and include items in Trash. Restoring a backup replaces the current library. Removing the extension or losing your profile can erase your data.</p>
      <p>Review the <Link href="/chatvault/privacy">privacy policy</Link> and <Link href="/chatvault/data-deletion">data deletion guide</Link> for details.</p>
      <h2>Availability and ending use</h2>
      <p>ChatVault is provided as available. We cannot guarantee uninterrupted operation or recovery of lost bookmarks. These terms do not limit any rights you have under applicable law. You can stop using ChatVault by removing it from Chrome.</p>
    </Article>
  );
}
