# Aniket Munde — professional portfolio

A responsive, single-page research and engineering portfolio for GitHub Pages at `https://aniketmunde.github.io/portfolio/`.

The existing HTML/CSS/JavaScript architecture is retained: no framework, runtime packages, external fonts, backend, or model hosting. JavaScript modules use JSDoc types checked by TypeScript, the only development dependency. Node 22 or newer is required for the development and build tools.

## Run and verify

```sh
npm ci --ignore-scripts
npm run typecheck
npm test
npm run build
npm run dev
```

Open `http://127.0.0.1:4173/portfolio/`. The server binds to loopback only. To inspect the exact public bundle, stop the development server and run `npm run preview`. Both commands deliberately test the `/portfolio/` subpath.

The build produces `dist/` from an explicit list of public files and reviewed assets. It rejects unexpected assets and oversized files. It does not copy source tools, documentation, original recordings, local media paths, or Git metadata. There are no production package dependencies.

## Edit content

`content.js` centralizes the profile, featured and additional projects, research, expertise, experience, education, social links, image paths, and public demo URLs. The four featured projects appear in the requested order. Each content structure has its own reusable renderer in `script.js`; layout and themes live in `style.css`.

- Change project descriptions, stacks, links, or order in `projects` / `additionalProjects`.
- Each featured project also has `highlight.value`, `highlight.context`, `insight.title`, and `insight.body`. The reusable native `<details>` renderer supplies the keyboard-accessible “Behind the Engineering” interaction without a dependency.
- Set a project `repo` to `null` for a private repository; the UI shows text instead of a broken link.
- For an approved screenshot or cover, update `image`, `imageSmall`, `alt`, and `caption`. The V2 covers have 1200×675 and 640×360 WebP variants; the wider EdgeSense image is contained with matching dark margins, preserving every part of the original. Add new filenames to `allowedAssets` in `scripts/build.mjs`. Keep illustrative covers labeled separately from real captures.
- Update the photograph using the existing responsive WebP filenames. Set profile paths in `profile`; update the static hero’s `src`, `srcset`, and dimensions if changing the image naming convention.
- Add a public poster link to `research.poster`. `posterThumbnail` is reserved for a future approved thumbnail; no poster is fabricated. The separate `thesis` entry links to the user-supplied DLR PDF; `profile.scholar` controls the Google Scholar profile links.
- The public CV is a separate copy with the private telephone text and `tel:` annotation removed. Review a replacement CV before adding it under the same public filename.

## Demonstrations

Approved public demo URLs go in the `videos` map in `content.js`, keyed by project ID:

```js
export const videos = {
  factorygraph: {
    kind: 'youtube',
    url: 'https://www.youtube-nocookie.com/embed/YOUR_VIDEO_ID',
    aspectRatio: '16 / 9',
  },
  // Or: { kind: 'mp4', url: 'https://your-approved-host.example/demo.mp4' }
};
```

Use the real eleven-character YouTube ID. External video URLs must use HTTPS. YouTube embeds use privacy-enhanced mode and load only after a visitor selects Watch Demo. The dialog does not autoplay, uses native controls/fullscreen, closes with Escape, removes players on close, and restores focus. MP4 players use their natural aspect ratio. A direct-video fallback link is available.

Google Drive videos use `kind: 'drive'` and `https://drive.google.com/file/d/FILE_ID/preview`, with the original `/view` URL as the fallback. Files must allow anyone with the link to view without signing in and finish Drive's video processing before playback can be verified.

Local recordings use the ignored `local-media.json` map of project IDs to absolute file paths. This checkout already has a local map for the three supplied recordings. `npm run dev` exposes only those specifically mapped files through loopback routes with HTTP byte-range support. These files remain outside the repository and production bundle. `npm run preview` disables all private media endpoints. A clean clone without local media works and shows noninteractive unavailable-demo labels.

The three user-supplied public Drive links are configured for FactoryGraph, MedChange, and manufacturing. The ignored local map uses the three updated recordings. EdgeSense has no supplied demo. No original video is committed or uploaded by the portfolio tooling.

## Deployment

`.github/workflows/pages.yml` installs locked dependencies, type-checks, tests, builds, and deploys `dist/`. It runs **only through manual workflow dispatch**, so a future source push does not automatically publish this redesign.

After explicit publication approval: review the diff and public assets, push the reviewed changes, choose GitHub Actions as the repository’s Pages source if needed, then manually run **Deploy portfolio to GitHub Pages**. The intended URL remains `/portfolio/`. No changes have been pushed and no deployment has been triggered by this task.

## Evidence and publication gaps

See `CONTENT_REVIEW.md` for sources, excluded claims, missing media, and verification limits. Only the specifically supplied covers and previously reviewed assets are included; private project source, unrelated medical captures, and original recordings stay outside the deployment bundle.

V2 replaces the previous project previews with the four specifically supplied cover artworks and the requested descriptions. The signature philosophy and three-stage methodology, larger portrait, contextual highlights, expandable engineering notes, and editorial research styling refine the existing implementation. The user-approved MedChange concept cover is included; unrelated medical images and all original recordings remain excluded from deployment. The conference poster is still missing.

The Open Graph and Twitter cards now reference `assets/social-preview-v2.png`, a 1200×630 image using the approved portrait, name, full professional title, and portfolio branding. Existing social and screenshot assets remain preserved. A local V1 source/build backup is under ignored `.qa/v1-before-refinement/`. Browser screenshots remain unavailable because the computer-use tool stopped on unreliable URL detection; see the manual acceptance checks in `CONTENT_REVIEW.md`.
