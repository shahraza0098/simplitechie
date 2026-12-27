This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## ChatVault website and Chrome Web Store

The Apps page links to ChatVault. The website uses the icon and synthetic screenshots from the ChatVault 1.0.0 release. The extension ZIP stays outside the website.

After deploying to simplitechie.com, open the following URLs while signed out. Check that all five pages work and confirm that support@simplitechie.com receives mail.

| Page | Public URL |
| --- | --- |
| Homepage | https://simplitechie.com/chatvault |
| Privacy policy | https://simplitechie.com/chatvault/privacy |
| Support | https://simplitechie.com/chatvault/support |
| Data deletion | https://simplitechie.com/chatvault/data-deletion |
| Terms of use | https://simplitechie.com/chatvault/terms |

Use the first three URLs in the [listing](https://developer.chrome.com/docs/webstore/cws-dashboard-listing) and [privacy](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy) tabs. Review the policy, terms, effective dates and dashboard disclosures against the actual release before submission. See the extension repository’s `docs/PUBLISHING.md` for permissions, reviewer instructions and release checks.

Leave `CHATVAULT_STORE_URL` unset until the listing is publicly available. Then set it to the full HTTPS listing URL on chromewebstore.google.com and rebuild the site. This enables the install links on the overview and support pages. No store credentials are needed for the website.
