# Paced: One Codebase, Every Platform

<div class="store-buttons">
  <a href="https://apps.apple.com/gb/app/paced/id6751472381" target="_blank" rel="noopener noreferrer">
    <img src="/images/apple-store/DownloadAppStore.svg" alt="Download on the App Store" class="h-10 w-auto" />
  </a>
  <a href="https://play.google.com/store/apps/details?id=app.paced.samuelmf&hl=en_GB" target="_blank" rel="noopener noreferrer">
    <img src="/images/play-store/DownloadPlay.svg" alt="Get it on Google Play" class="h-10 w-auto" />
  </a>
  <a href="https://github.com/samumartinf/paced/releases/latest" target="_blank" rel="noopener noreferrer" class="desktop-download">
    Download for Linux · macOS · Windows
  </a>
</div>

I don't like any task management app on the App Store. I also think habits are just recurring tasks — same thing, different cadence. And no task app I've used syncs reliably across phone, laptop and iPad.

So I built my own. It has been on the App Store since November 2025, and over the last few months it stopped being "an app I made" and became a small platform: six targets from one codebase, a backend I run and you can self-host, an offline sync engine, an MCP server so AI agents can read and write your data, a Swift widget extension for the iOS home screen, a paid support tier, and an AGPL licence over the whole thing. I use it every day, and I still ship to it most weeks.

## What it does now

- **Habits** — daily, specific weekdays, N times a week, or monthly. Streaks, completion goals, colour-coded icons, and three ways to look at them: a day list, a week matrix, cards. Habits that aren't due today stay out of the way.
- **Tasks & projects** — Kanban boards, priorities, due dates, reminders, projects, archive. Drag a card between columns on desktop, or hold and drag it on a phone.
- **Today** — the home tab is one ranked list: overdue, due today, the next seven days, open habits, done today. One tap completes, and the row flies to Done.
- **Sharing** — invite someone by email into a project and they can edit its tasks. Built for two to five people — a couple, a family — not a company with roles and SSO.
- **AI access** — Paced is an MCP server. Generate a token in Settings and Claude, or any MCP client, can list your habits, tick one, read your tasks, create a project. Thirteen tools, and a read-only token if you'd rather it only looked.
- **Everywhere** — iOS, Android, macOS, Windows, Linux and the web. Offline-first on all of them, English and Spanish.

## The shape of the thing

Most side projects are one thing. This one is six, in one repo:

| Piece | What it is |
| --- | --- |
| Front end | SvelteKit 2 + Svelte 5 runes, TypeScript, Tailwind, shadcn-svelte |
| Native shell | Tauri v2 → iOS, Android, macOS, Windows, Linux; the same codebase is a PWA |
| Backend | PocketBase — schema, access rules and server hooks live in versioned migrations |
| Sync engine | IndexedDB (Dexie) locally, a write queue, per-table cursors, tombstones |
| MCP worker | Cloudflare Worker exposing 13 tools to AI clients, per-user tokens |
| Widget | Swift WidgetKit extension reading a snapshot the app writes into an App Group |

That's the jump from "an app" to "a platform". The app is the easy half. The hard half is what happens when two devices edit the same thing offline, when a stranger self-hosts it, or when an AI agent writes to your tasks.

## One codebase, six platforms

Paced is a single SvelteKit codebase that compiles to:

- **iOS** — native app via Tauri v2, on the App Store
- **Android** — native app via Tauri v2, on Google Play
- **macOS** — .dmg, Apple Silicon and Intel
- **Windows** — .exe and .msi
- **Linux** — .deb, .AppImage, .rpm, plus `paced-bin` on the AUR
- **Web** — PWA that installs to the home screen

One `pnpm build`. No React Native shim, no Electron, no separate codebases. Tauri v2 is the native shell everywhere: the same Rust backend, the same Svelte front end, and the platform's own WebView on iOS and Android.

**Try it:** [paced.app](https://paced.app) · [App Store](https://apps.apple.com/gb/app/paced/id6751472381) · [Google Play](https://play.google.com/store/apps/details?id=app.paced.samuelmf&hl=en_GB) · [Desktop downloads](https://github.com/samumartinf/paced/releases/latest) · [Source](https://github.com/samumartinf/paced)

## Offline-first is the hard part

Anyone can build a to-do list. The part that took the time is what happens when the wifi drops.

The client is the source of truth until the server says otherwise. Every write lands in a local store and a queue, and the queue is the only thing that talks to the server. Record IDs are generated on the client before the request goes out, so a retry after a timeout is the same record rather than a duplicate. Outbound payloads carry only the fields that changed. Habit counts go up through an atomic server-side increment, so two phones ticking the same habit on the same day don't lose a completion. Deletes are tombstones that remember who could see the record, so they propagate to the people you shared with and nobody else. Cursors are per table, so a big habits table doesn't slow down tasks.

And when two devices edit the same task while offline, it merges field by field instead of letting the last write win. More work to build. You lose less data.

## Your data, your server

The default is a hosted PocketBase instance, and the whole thing runs for about €5/month. But nothing ties you to it:

```bash
docker compose up -d
```

That starts PocketBase and the web app with the schema, rules and hooks applied from the repo on boot — there is no schema file to import. Images are published to `ghcr.io`, and the app lets you point at any server at runtime (sign-in screen → **Use my own server**), so the store builds work against your instance without a rebuild. Each server gets its own local database, so switching never mixes data.

The whole thing is AGPL-3.0 on [GitHub](https://github.com/samumartinf/paced).

## It talks to AI agents

MCP (Model Context Protocol) is how Claude and other assistants call tools. Paced ships its own server as a Cloudflare Worker: generate a token in Settings → Connect AI and your assistant can read and write your habits, tasks and projects — including the projects other people have shared with you.

Two details I'm happy with. Tokens are hashed at rest and exchanged for a per-request user token, so PocketBase's own rules still decide what each person can see. And a read-only token doesn't just refuse writes — the write tools are never registered at all.

## Native, not a wrapper

The Tauri shell is a Rust binary around the same front end. No Chromium blob, no 200MB download.

Then the parts that aren't web at all: local notifications, including a **Mark done** action that completes a task without opening the app; haptics; and iOS home-screen widgets. WidgetKit can't run JavaScript or a webview — the system renders widgets out of process — so the widget is a real Swift target reading a snapshot the app writes into an App Group. Getting that extension to build, sign and ship beside the app took longer than the widget did.

## Selling it

Paced is free, and every feature is free. There's a Support page with a monthly or one-time contribution, handled by Polar as merchant of record, so VAT and receipts aren't my problem.

I did it to learn how selling works end to end — product, checkout, merchant-of-record rules — and the first version got rejected: donations on a closed-source app weren't allowed, so I opened the source under AGPL and turned it into sponsorship. That was the right trade anyway. Nothing is gated, and the iOS build won't even show you the link.

## What was hard

- **Tauri mobile builds.** Getting iOS and Android to compile from the same Rust codebase took weeks of CI iteration. Code signing is its own circle of hell.
- **The sync engine, twice.** The first version worked. Then sharing, offline edits and deletes arrived and it didn't. The second one has an idempotent queue and field-level merge.
- **Widgets can't run JavaScript.** App Groups, a separate Swift target, a versioned snapshot contract, and an App Store Connect check that rejects the upload when the extension's version drifts from the app's.
- **Self-hosting without a fork.** One build has to talk to any server: runtime config instead of a baked-in URL, a health check before accepting an address, one local database per server.
- **Being a public repo.** Hashing tokens, minting per-request credentials, and an email lookup that answers "does this person have Paced?" without becoming a way to enumerate users — exact address only, rate limited, and sharing never depends on it.
- **Timezones.** Habits reset at midnight. But whose midnight? What if you travel?

## What I'd do differently

- **Build mobile layout first.** I did desktop-first and had to rework several components.
- **E2E tests earlier.** Playwright caught bugs unit tests never would.
- **Design the sync model on paper before the features.** Offline-first was in the plan from day one, and the sync engine still got rewritten once the data model grew up.

## Deployment

PocketBase and the web app run on a Hetzner VPS behind Coolify. The MCP server is a Cloudflare Worker. Desktop and mobile builds are compiled by GitHub Actions; store submissions are still manual. Total running cost: about €5/month. No serverless cold starts on your data, no vendor lock-in.

---

**[paced.app →](https://paced.app)**  ·  **[Source →](https://github.com/samumartinf/paced)**
