# ptos.dev

The official ptOS landing page: **https://ptos.dev**. ptOS is a portable,
TOS-compatible operating system derived from EmuTOS. Its source and development
activity live at https://github.com/kelihlodversson/pTOS.

## Local development

Use Node.js 24 LTS and npm. Astro generates static HTML and CSS with no browser
JavaScript, external font services, backend, or UI framework.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The development server is normally at http://localhost:4321. Production output
is written to `dist/`; preview serves that output locally.

## Editing

- `src/pages/index.astro`: homepage content.
- `src/layouts/Layout.astro`: shared document and metadata.
- `src/styles/global.css`: responsive styles.
- `public/images/pterry-original.jpg`: unchanged supplied pTerry illustration.
- `public/images/pterry.webp` and `pterry-640.webp`: optimized responsive copies.

When updating authorized artwork, preserve the original and regenerate both WebP
sizes, retaining proportions and any transparency. Update image dimensions,
alt text and Open Graph metadata if needed. The current original is an opaque
1254 × 1254 JPEG; WebP copies use quality 91. No mascot has been redrawn.
The favicon uses `pt/` using the GEM desktop green.

Keep future pages in `src/pages/` and reuse the layout. The Programmer’s Reference
is maintained at https://docs.ptos.dev/ and linked from the shared navigation and
homepage. Verify technical claims against the ptOS source before changing copy.
Follow the [design book’s project naming conventions](https://github.com/kelihlodversson/ptOS/blob/master/doc/design-book.md#project-names) when editing titles and prose.

## Deployment and domain

`.github/workflows/deploy.yml` builds on pushes to `main` and manual dispatch,
then deploys `dist/` with the official GitHub Pages actions. Dependencies are
locked; actions are pinned to release commit SHAs. The `github-pages` environment
records production deployments. No Cloudflare secrets are required by the build.

Repository **Settings → Pages** controls the publishing source (GitHub Actions),
custom domain (`ptos.dev`) and HTTPS enforcement. The domain is configured there,
not in a source CNAME file. Astro's canonical origin is in `astro.config.mjs`.

Cloudflare provides DNS, TLS termination, reverse proxying and standard static
asset caching; GitHub Pages hosts the files. Apex DNS uses GitHub's four
`185.199.108.153` through `185.199.111.153` A records. `www` is a CNAME to
`kelihlodversson.github.io`; GitHub Pages redirects it to the configured apex.
Use DNS-only records until GitHub provisions its apex and www certificate, then
enable proxying and Cloudflare **Full (strict)** TLS. Keep HTML on standard caching
(no Cache Everything rule); retain origin cache headers. Never use Flexible TLS.

## Troubleshooting

1. Check the Actions deployment run: installation/build errors are in `build`,
   publication and permission errors in `deploy`. Reproduce with `npm ci` and
   `npm run build` on Node 24.
2. Check Settings → Pages for the correct custom domain, DNS check and certificate.
   New certificates can take time; enable Enforce HTTPS when available.
3. Confirm Cloudflare apex A records and www CNAME, with no conflicting records,
   redirects, Worker routes or HTML cache rules. Verify both hostnames over HTTPS.
4. A Cloudflare 526 indicates origin certificate validation failed: check GitHub's
   certificate and domain assignment. Temporarily use DNS-only for provisioning;
   keep Full (strict), and restore proxying after origin HTTPS validates.
5. If content is stale, compare the deployed commit in Actions, then purge only
   affected Cloudflare URLs if necessary. Avoid long-lived HTML cache overrides.

The existing LICENSE is preserved.

## CDN configuration

Cloudflare proxying was enabled on 2026-11-12 for all four apex A records and
for the `www` CNAME. SSL/TLS mode is **Full (strict)**. GitHub Pages reports an
approved certificate covering `ptos.dev` and `www.ptos.dev`, and HTTPS enforcement
is enabled. GitHub Pages remains the origin and handles the canonical www-to-apex
redirect; no Worker, Cloudflare Pages site or redirect rule was introduced.

Cloudflare uses standard static-file caching. Browser Cache TTL is set to
**Respect Existing Headers** (`0` in the API), retaining GitHub's cache policy.
There is no Cache Everything rule or HTML cache override. Content-hashed Astro
CSS uses new URLs on change; unversioned artwork and fonts follow origin TTLs.

Configuration was read back successfully from Cloudflare. End-to-end HTTPS,
cache response headers and the www redirect could not be verified from the
execution environment because public URL access was blocked. To verify from an
unrestricted connection, run `curl -I https://ptos.dev`, repeat against a static
asset to inspect `cf-cache-status`, and run `curl -IL https://www.ptos.dev` to
confirm the apex redirect without a TLS error or loop. New DNS proxy settings
may take several minutes to propagate. Do not weaken TLS if an origin error
appears; check the GitHub certificate and domain assignment instead.

## Title-bar font

The decorative pTerry title bar uses the supplied Atari ST 8x16 System Font
by divVerent, self-hosted at `public/fonts/AtariST8x16SystemFont.ttf`. Source:
https://www.dafont.com/atari-st-8x16-system-font.font . Other text uses system fonts.

The web font copy (`AtariST8x16SystemFont-web.ttf`) aliases the original close
glyph at U+0085 to private-use U+E085. Browsers treat U+0085 as a control character;
the alias preserves the exact glyph outlines while making it reliably renderable.
The supplied original TTF is retained unchanged.

## Project pages

`src/data/projects.ts` contains the five project introductions and repository
links, grouped into subprojects and related apps. Static routes in
`src/pages/projects/` and `src/pages/apps/` use `src/layouts/Project.astro`.
The shared document layout gives each route its own title, description and
canonical URL. Homepage cards link to every project. TypeShelf screenshots in
`public/images/typeshelf/` come unchanged from its `docs/images/` directory;
the app page credits the source. RCS currently has no published screenshots
in its repository. Update descriptions against the upstream README and current
port documentation, keeping experimental support and known limits explicit.

## Features & Ambitions

`src/pages/features/index.astro` introduces seven features, with the three main
architectural directions first: portability, per-process address spaces and
userspace AES. `src/data/features.ts` contains their summaries, implementation
scope, limitations, ambitions and links to source evidence. The static detail
route uses `src/components/FeatureDiagram.astro` for responsive HTML/CSS diagrams;
no diagram runtime or client JavaScript is shipped. `features/platforms.astro`
keeps the main architecture/configuration comparison in one place.

All site pages were reviewed on 2026-12-08 against these default-branch revisions.

| Repository | Revision |
| --- | --- |
| ptOS | [`ec21a5888403f3da9677daca3dea697b85a3ad59`](https://github.com/kelihlodversson/pTOS/commit/ec21a5888403f3da9677daca3dea697b85a3ad59) |
| ptLibc | [`2ea52d21c251d142b964612d72c60cca3f94010b`](https://github.com/kelihlodversson/pt-libc/commit/2ea52d21c251d142b964612d72c60cca3f94010b) |
| ParaTOS | [`5cee4142dcc07f66e2ec77b88e949139b1692a30`](https://github.com/SapionAps/ParaTos/commit/5cee4142dcc07f66e2ec77b88e949139b1692a30) |

Update `sourceRevision` in `src/data/features.ts` after rechecking the evidence
links. Use `doc/native-targets.txt` for current boot profiles and
`doc/libaes-compatibility.md` for the native AES API. Use the ParaTOS backend
documentation for emulated AES. The ARM and m68k desktop profiles target QEMU.
The Falcon screenshot uses a local truecolor ROM build. Standard Atari, Amiga
and Raspberry Pi release profiles boot EmuCON.

The platform page documents the ptOS 1.0 target policy in kernel issue #644.
The platform page links to the maintained target matrix and to the archived
pre-cutover source at the kernel repository’s `last-non-mmu` tag.

`public/images/features/libaes-objects.png` comes from ptOS's
`doc/screenshots/`. The graphics feature page shows TypeShelf and RCS on x32,
ARM and Falcon. The compatibility page shows GFA-Basic Editor via ParaTOS on
x32. The TypeShelf page preserves the original project screenshots.
`src/components/SiteHeader.astro` provides shared site navigation.

Feature detail pages also list curated open tracker items under **Planned &
ongoing work**. `src/data/feature-issues.ts` stores issue numbers, exact titles,
links, context and the review date. Status is an editorial snapshot, not a live
GitHub feed. Only mark work **In progress** when an active implementation is
verified.
When updating these lists, recheck issue and PR state, remove or reclassify
closed work, and update `issuesReviewedAt`. No GitHub credentials or API calls
are added to the static website or build.
