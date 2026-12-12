# IP Holdings public deployment record

Verified December 11, 2026 (America/Chicago).

## Restoration
- Source: ascend-stack/ascend-ip-holdings, main.
- Initial clean build commit: 541df407b792a5a014c56ce28b4e1a58ca651b57.
- Cloudflare Pages project: ascend-ip-holdings.
- Initial deployment: fca27ec3-ab74-49a5-b3bc-f06f1f736291.
- Build command: node scripts/build-public.mjs.
- Published directory: public-site (explicit 22-file allowlist; Cloudflare consumes _headers as configuration).
- Root and www CNAME changed from ascend-stack.github.io to ascend-ip-holdings.pages.dev, Proxied, Auto TTL.
- Both custom-domain associations moved from inactive legacy ascend-ip-holdings-site. Legacy project and deployment history retained.
- Google Workspace MX and TXT records left unchanged.

## Verification
- Root homepage loads over HTTPS with existing metallic emblem/engineering design.
- www redirects to root homepage.
- Technology overview loads; shared stylesheet loaded with 13 CSS rules.
- README.md and scripts/build-public.mjs show branded page-not-found output.
- Emblem links to https://corporate.ascendstrategicholdingsllc.com/.
- Local build/link/asset/allowlist checks passed before deployment.
- Root and www domains both shown Active, SSL enabled in Cloudflare.
- Founder approved adding only ascend-ip-holdings to the existing Cloudflare GitHub App installation. Saved repository selection; other five repository grants unchanged. Cloudflare Git connection warning cleared. This record update verifies the automatic build trigger.

## Rollback reference
Prior web CNAME values for root and www: ascend-stack.github.io, Proxied, Auto TTL. These previously served a GitHub Pages 404; restoring them would restore that broken destination. Prefer Cloudflare deployment rollback for future content regressions.

This record is excluded from the published allowlist. The GitHub repository itself remains public; excluded files are not confidential merely because they are absent from the website.

## Card backgrounds — December 12, 2026

Corporate dashboard first, IP Holdings second, per founder direction. IP capability cards use existing allowlisted engineering assets with contrast overlays. The 22-file build passed; Cloudflare deployed commit 4e93f5894a03db3cb05d47e268f8ef913208b5b9. Deployment preview visually checked. Versioned stylesheet reference added to refresh cached browsers. No public text or links changed.
