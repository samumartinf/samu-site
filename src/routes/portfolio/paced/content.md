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

Paced is a habit tracker and task manager that I built for myself. I could not find a task manager that treated habits as recurring tasks and kept everything in sync across a phone, a laptop and a tablet, so I wrote one. It is now live on the App Store and Google Play, with desktop builds and a PWA, and the source is AGPL-3.0.

The app is the easy half. What makes it worth writing about is the machinery underneath: a local-first client, a sync queue with a single writer, a PocketBase backend that can be self-hosted, and an MCP server that lets an AI assistant work with the same data through the same permissions. It is also a small product. The limits below are real, and they matter as much as the features.

## What it does

- **Habits** — daily, specific weekdays, N times a week, or monthly. Streaks, completion goals, colour-coded icons and three views: a day list, a week matrix and cards. A habit that is not due today stays out of the way.
- **Tasks and projects** — Kanban boards, priorities, due dates, reminders, projects and an archive. Cards can be dragged between columns on desktop and on a phone.
- **Today** — one ranked list: overdue, due today, the next seven days, open habits and done today. One tap completes a task and the row moves to Done.
- **Sharing** — invite someone by email into a project and they can edit its tasks. Built for two to five people, such as a couple or a family, not for a company with roles and SSO.
- **AI access** — a token generated in Settings → Connect AI lets Claude or any MCP client list your habits, tick one, read your tasks and create a project. There are 13 tools, and a read-only token can be restricted to reads.
- **Everywhere** — iOS, Android, macOS, Windows, Linux and the web, in English and Spanish, with offline support on all six.

## The shape of the thing

Most side projects are one thing. Paced is six pieces in one repository:

| Piece | What it is |
| --- | --- |
| Front end | SvelteKit 2 + Svelte 5 runes, TypeScript, Tailwind, shadcn-svelte |
| Native shell | Tauri v2 → iOS, Android, macOS, Windows, Linux; the same front end is also a PWA |
| Backend | PocketBase, with schema, access rules and hooks in versioned migrations |
| Sync engine | IndexedDB through Dexie, a write queue, per-table cursors and tombstones |
| MCP worker | A Cloudflare Worker that exposes 13 tools to MCP clients through per-user tokens |
| Widget | A Swift WidgetKit extension that reads a snapshot the app writes into an App Group |

What turns that list into a platform is the boundaries: two devices editing the same thing offline, a stranger self-hosting the backend, and an AI agent writing to a task. Those are the cases where the design either works or does not.

## One codebase, six platforms

Paced is one SvelteKit codebase that is packaged as:

- **iOS and Android** — native apps through Tauri v2, on the App Store and Google Play
- **macOS** — a `.dmg` for Apple Silicon and Intel
- **Windows** — `.exe` and `.msi` installers
- **Linux** — `.deb`, `.AppImage` and `.rpm`, plus `paced-bin` on the AUR
- **Web** — a PWA that can be installed to the home screen

The front end is the same on every target. Tauri wraps it with a Rust shell and the platform's own webview; there is no separate React Native or Electron codebase. The web build reads its backend address at runtime rather than at build time, which is what lets the same store build talk to a self-hosted server.

**Try it:** [paced.app](https://paced.app) · [App Store](https://apps.apple.com/gb/app/paced/id6751472381) · [Google Play](https://play.google.com/store/apps/details?id=app.paced.samuelmf&hl=en_GB) · [Desktop downloads](https://github.com/samumartinf/paced/releases/latest) · [Source](https://github.com/samumartinf/paced)

## Offline-first is the hard part

The client is the source of truth until the server says otherwise. Every write lands in a local store and is appended to a queue; the queue is the only thing that talks to PocketBase. New records carry a client-generated PocketBase id before the request goes out, so a retry after a timeout is the same record rather than a duplicate. On a `create`, the engine also checks an "already exists" response and confirms the row's owner before treating it as its own.

Outbound updates carry only the fields that changed, so a partial edit from one device is a partial patch on the server. Habit counts use an atomic server-side increment instead of read-modify-write, so two phones ticking the same habit on the same day do not lose a completion. Deletes are tombstones that record who could see the record, so they propagate to the people you shared with and not to everyone else. Pulls use one cursor per table, a five-minute overlap window and a separate cursor for deletions; a failure on one table does not move its cursor.

Transient failures — a network error, a timeout, a 429 or a 5xx — stay in the queue and retry with capped exponential backoff. A 4xx validation or permission error stops the item and surfaces it in the UI, where it can be retried or discarded instead of failing silently.

What that does not do is conflict-free merging. There is no CRDT. If two devices edit different fields of the same task, both edits survive. If they edit the same field, the last write to reach the server wins. A local record with unsynced edits is not overwritten by a pull. That is a deliberate trade for a small app, not a promise of magic.

## Your data, your server

The default is a hosted PocketBase instance. Nothing ties you to it:

```bash
docker compose up -d
```

That starts PocketBase and the web app with the schema, rules and hooks from the repository applied on boot; there is no schema file to import. Images are published to `ghcr.io`. The app lets you point at any server at runtime (sign-in screen → **Use my own server**), and the web container reads its server address from `PACED_POCKETBASE_URL`, so the store builds work against your instance without a rebuild. The local database is keyed by server address, so switching servers never mixes data.

The source, including the backend, is AGPL-3.0 on [GitHub](https://github.com/samumartinf/paced).

## It talks to AI assistants

MCP (Model Context Protocol) is how Claude and other assistants call tools. Paced ships its own server as a Cloudflare Worker: generate a token in Settings → Connect AI and your assistant can read and write your habits, tasks and projects, including the projects other people have shared with you.

Two details I am happy with. Tokens are stored as SHA-256 hashes and exchanged for a fresh per-request user token, so PocketBase's own access rules still decide what each person can see. And a read-only token does not merely refuse writes: the six write tools are never registered at all, so they are neither advertised nor callable.

## Native parts

The Tauri shell is a Rust binary around the same front end, using the system webview instead of bundling a browser.

Then there are the parts that are not web at all: local notifications, including a **Mark done** action that completes a task without opening the app; haptics; and iOS home-screen widgets. WidgetKit cannot run JavaScript or a webview, so the widget is a Swift target reading a snapshot the app writes into an App Group. Getting that extension to build, sign and ship beside the app took longer than the widget itself.

## Selling it

Paced is free, and every feature is free. The Support page has a monthly or one-time contribution handled by Polar as merchant of record, so VAT and receipts are not my problem. There is nothing gated. The iOS build does not show the support link, because the App Store rules treat it differently from the web.

The first version was rejected because donations on a closed-source app were not allowed. Opening the source under AGPL and treating the support page as sponsorship was the right trade anyway.

## Limitations

- **No end-to-end encryption.** The server can read the data it stores. That is the hosted instance's job; self-hosting keeps the data on a server you control.
- **Sharing is one role, by email.** The owner can edit the project and members can edit its tasks. There are no roles, assignees, comments or admin console. Shares are stored as email addresses, so a member who changes their email loses access without a warning.
- **Sync is patch-based, not conflict-free.** It is last-writer-wins per field, with no merge UI and no CRDT. See above.
- **MCP is a fixed toolset.** Thirteen tools cover habits, tasks and projects; there is no arbitrary query language. A read-only token removes every write tool.
- **Widgets are iOS home-screen only.** There are no lock-screen or Android widgets.
- **The PWA is not the native app.** Notifications, haptics and the widget are native features and are not available in the browser install.
- **Small surface area.** English and Spanish only, no SSO or team administration, and no service-level guarantee on the hosted instance or the MCP worker.

## What was hard

- **Tauri mobile builds.** Getting iOS and Android to compile from the same Rust project took weeks of CI iteration. Code signing was the long, unglamorous part.
- **The sync engine, twice.** The first version worked for one device. It did not survive sharing, offline edits and deletes, so I rewrote it around an idempotent queue, per-table cursors and tombstones.
- **Widgets cannot run JavaScript.** App Groups, a separate Swift target, a versioned snapshot contract and an App Store Connect check that rejects the upload when the extension's version drifts from the app's.
- **Self-hosting without a fork.** One build has to talk to any server: runtime configuration instead of a baked-in URL, a health check before accepting an address, and one local database per server.
- **Being a public repo.** Hashing tokens, minting per-request credentials and an email lookup that answers "does this person have Paced?" without becoming a way to enumerate users: exact address only, rate limited, and sharing never depends on it.
- **Timezones.** Habits reset at midnight. But whose midnight? What if you travel?

## What I would do differently

- **Build the mobile layout first.** I did desktop-first and had to rework several components.
- **Write E2E tests earlier.** Playwright caught bugs that unit tests never would have.
- **Design the sync model on paper before the features.** Offline-first was in the plan from day one, and the engine still needed rewriting once the data model grew up.

## Deployment

PocketBase and the web app run on a Hetzner VPS behind Coolify. The MCP server is a Cloudflare Worker. Desktop and mobile builds are compiled by GitHub Actions; store submissions are still manual. There is no serverless layer on the data path.

---

**[paced.app →](https://paced.app)**  ·  **[Source →](https://github.com/samumartinf/paced)**
