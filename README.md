# Ascend IP Holdings LLC

Primary website repository for **Ascend IP Holdings LLC**, a Delaware limited liability company focused on the strategic ownership, governance, and licensing of engineered intellectual property assets.

## Website
https://ascendipholdings.com

## Repository status
This is the designated primary repository for website development and future hosting migration. The former duplicate repository, `ascend-ip-holdings-site`, has been deleted. Make future website changes here.

## Focus Areas
- Advanced mechanical systems
- Vehicle architecture integration
- Intellectual property licensing
- Engineering concept development

## Licensing Inquiries
licensing@ascendipholdings.com

## Legal
All intellectual property referenced on this site is owned or controlled by Ascend IP Holdings LLC. Certain technologies may be patent pending and are disclosed only under non-disclosure agreement.

© 2026 Ascend IP Holdings LLC

## Public deployment boundary

Build with `node scripts/build-public.mjs` and publish only `public-site/`.
The build copies an explicit list of reviewed brochure pages, styles, scripts,
images, and public discovery files. Repository notes, brand specifications,
build scripts, configuration, and source history are excluded from that output.

For Cloudflare Pages, use no framework preset, build command
`node scripts/build-public.mjs`, and build output directory `public-site`.
Confirm existing project and domain settings before connecting the domain.
Do not publish the repository root.

The output includes a dedicated 404 page so missing source/configuration paths
do not fall back to the homepage. File exclusions limit deployed content and
do not change repository visibility.
