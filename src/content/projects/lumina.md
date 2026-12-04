---
title: Lumina
category: Offline-first application
summary: A course player with no backend. It plays course folders straight from your disk and keeps notes, bookmarks and progress beside the files.
order: 3
year: 2026
context: Personal project
team: Individual
role: Designed and built the whole application.
problem: Downloaded courses end up as folders of videos, PDFs and subtitles with no structure, progress tracking or notes, and most course players want an account and an upload.
evidence:
  - value: 0 servers
    label: no account, no upload; files never leave the device
  - value: PWA + desktop
    label: installable web app and a Tauri build for Windows
stack: [Vanilla JavaScript (ES modules), Tailwind CSS, Tauri, Plyr, PDF.js, IndexedDB, File System Access API, Service Worker]
repo: https://github.com/rayedriasat/lumina
demo: https://rayedriasat.github.io/lumina/
cover: ../../assets/projects/lumina-player.jpg
coverAlt: Lumina playing a lesson. A file-tree sidebar lists numbered lessons with PDFs and videos; the main pane shows the course-overview video with a notes panel below.
detailPage: true
---

## The problem

Courses bought or downloaded for offline study arrive as plain folders: videos, subtitle files, PDFs and HTML handouts in nested directories. A file manager plays them one at a time, with no sense of order, no progress and nowhere to take notes. Most course platforms that do offer this want the files uploaded to their servers.

## Why it was interesting

The constraint was zero backend. Everything had to run in the browser against files on the user's disk, and keep working with no network. That meant leaning on platform APIs that are still uneven across browsers, and designing storage so progress travels with the course folder rather than living in one browser profile.

## What I did

I designed and built Lumina on my own: the folder scanner, the player, the viewers, the progress model, the dashboard and the desktop packaging.

## System

- **Folder access.** The File System Access API reads the chosen folder. Folder handles are stored in IndexedDB so courses reappear after a reload.
- **Ordering.** Nested folders are scanned and lessons sorted naturally, so "Lesson 2" comes before "Lesson 10".
- **Progress travels with the files.** Completion, playback position, notes, bookmarks and indexed durations are written to a `course-progress.json` inside the course folder. Progress is weighted by duration, so a 40-minute lecture counts for more than a 2-minute intro.
- **Playback.** Plyr handles video. SRT subtitles are converted to WebVTT on the fly, and a searchable caption panel jumps to any line. Seek previews come from a background-generated thumbnail sprite.
- **Other lesson types.** PDF.js renders PDFs, and HTML lessons open in a sandboxed iframe.
- **Study tools.** Markdown notes per lesson, file and timestamp bookmarks, an activity heatmap, streaks and a full profile export and import.
- **Offline shell.** A service worker caches the app shell. Tailwind is pre-compiled to a static stylesheet, which removed about 400 KB of boot JavaScript.
- **Desktop.** A Tauri wrapper with a native filesystem bridge builds Windows installers for machines whose browsers lack the File System Access API.

## Limitations

- The web build needs a Chromium-based desktop browser. Firefox, Safari and mobile browsers lack the File System Access API; the Tauri app is the fallback.
- MP4 (H.264) is the safest format. MKV and less common codecs depend on the browser.
- The hosted demo page loads Google Analytics to count visits. The app itself never sees course files or data.
