---
title: Android TV Makeover
category: Android and home-network tooling
summary: Cleaning a malware-infected Android TV box, then adding a Wi-Fi phone remote and live news and weather cards to its home screen.
order: 6
year: 2026
context: Personal project
team: Extension of an open-source project
role: Added the Wi-Fi remote, the news and weather cards, a theme and the device-specific cleanup record.
credit: Built on cleanyourtv by Gathin (MIT licence). The debloat procedure, ADB tools and the Apple TV-style launcher are theirs.
problem: A cheap TV box shipped with system-level malware and a cluttered launcher, and had no usable remote beyond its own.
stack: [Java, Android SDK, Android services, content providers, HTTP, ADB, Open-Meteo, RSS]
repo: https://github.com/rayedriasat/android-tv-makeover
cover: ../../assets/projects/tv-home.jpg
coverAlt: The TV home screen. A clock, a card of three local news headlines, a weather card with hourly and seven-day forecasts, and an app dock below.
---

The foundation is [cleanyourtv](https://github.com/Gathin23/cleanyourtv) by Gathin: its debloat procedure, ADB tools and launcher. On top of it I documented one box's cleanup (27 packages disabled, reversibly) and built a TV Remote app in plain Java. It serves a phone or laptop remote on the local network with PIN pairing: a D-pad, a touchpad with a real cursor, typing, a live view of the screen, an app launcher and voice commands. A companion service fetches weather from Open-Meteo and headlines from Google News RSS, and passes them to the launcher through a read-only content provider, so the launcher itself keeps no internet permission.
