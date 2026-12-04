---
title: ScholarMate
category: AI research workspace
summary: An offline-first workspace for reading, annotating, searching and discussing research papers, with every file kept in the user's own Google Drive.
order: 1
year: 2025–26
context: CSE299 Junior Design, North South University
team: Team of four
role: Project lead. Worked across the Flutter client and FastAPI backend.
problem: Research tools usually force a choice between cloud storage you don't control and a local PDF reader with no search, AI or collaboration.
evidence:
  - value: Best Session Performer
    label: IEB APMEE 2025, where the ScholarMate paper was presented
  - value: 3 platforms
    label: Web, Android and Windows from one Flutter codebase
stack: [Flutter, Drift / SQLite, FastAPI, LangChain, bge-small-en-v1.5, Pinecone, Supabase Postgres + Realtime, Google Drive API, Tesseract OCR]
repo: https://github.com/rayedriasat/ScholarMate
diagram: scholarmate
detailPage: true
---

## The problem

Researchers keep their papers in one place, read them in another, annotate in a third and lose track of what they found. Cloud tools solve this by moving the library into their own storage. Local readers keep the files private but offer no search across a collection, no AI assistance and no way to work with a group.

## Why it was interesting

The design question was how much of a modern AI workspace can work without the server owning anything. ScholarMate treats Google Drive as the only file store and a local database as the working copy, so the backend holds just metadata, annotations and search indexes. That constraint shaped every other decision: sync, permissions and retrieval all had to work against files the service does not own.

## What I did

I led the four-person team that built the original ScholarMate for CSE299 and worked across both the Flutter client and the FastAPI backend: document workflows, the offline cache and sync, retrieval-augmented search and chat, and real-time collaboration. I presented the project's paper at the 6th Annual Paper Meet (APMEE 2025) of the Institution of Engineers, Bangladesh, where it received the Best Session Performer award.

Teammates: Barshon Basak, Jawadul Karim Tanzim and Mezbah Uddin Ahmed.

## System

- **Client.** One Flutter codebase for Web, Android and Windows. A Drift (SQLite) database is the working copy, so browsing, reading, annotating and notes keep working offline. Changes made offline are queued and reconciled when the connection returns.
- **Files.** Documents live in the user's Google Drive. ScholarMate stores derived data only.
- **Retrieval.** PDFs are extracted page by page, split into roughly 400-character chunks, embedded with a locally bundled `bge-small-en-v1.5` model and indexed in Pinecone with per-user filters. Answers come back with the passages they were built from.
- **Models.** A provider layer lets users bring their own API key. Groq is the default; OpenAI, Anthropic and others are supported.
- **Collaboration.** Viewer and editor roles, public read-only links, and live annotation sync and presence through Supabase Realtime, with row-level security scoping every row.
- **Capture.** Camera scanning with on-device Tesseract OCR and a server-side fallback.
- **Security.** OAuth refresh tokens and user API keys are encrypted at rest with Fernet.

An earlier iteration of the architecture explored other vector-store options. The description above follows the current public repository.

## Limitations

- AI chat needs a connection. A fully on-device retrieval pipeline is designed in the repository but not yet built.
- There are no iOS or macOS builds yet.
- Automated test coverage for sync and collaboration is still thin.

## Continuation

After the original project, I mentored two follow-on student teams working on a second version of ScholarMate through remote progress reviews and technical guidance. My role there was **project supervisor / technical mentor**. I did not implement that version.
