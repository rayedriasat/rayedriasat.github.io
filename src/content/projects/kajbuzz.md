---
title: KajBuzz
category: AI-assisted planning
summary: An academic task planner that places assignments into your free time by priority, deadline and estimated effort, and warns you when the week no longer fits.
order: 5
year: 2026
context: Personal project
team: Lead developer, with two contributors
role: Lead developer. Built the scheduling engine, integrations and most of the interface; two collaborators contributed smaller changes.
problem: Students track deadlines in one place and free time in another, so overload shows up only when it is too late to rebalance.
stack: [Python, Django, HTMX, Alpine.js, Tailwind CSS, MySQL, OpenRouter API, Django-Q2, Google OAuth]
repo: https://github.com/rayedriasat/intelligent_task_planner
cover: ../../assets/projects/kajbuzz-calendar.jpg
coverAlt: KajBuzz calendar view. A weekly calendar with scheduled task blocks, and a column of unscheduled tasks with estimated durations beside it.
---

A scheduling engine places tasks into defined availability blocks, splits large tasks across several intervals and flags overload when work exceeds the time available. A chat assistant built on the OpenRouter API discusses the schedule and suggests changes with its reasoning. The repository includes services for Google Calendar sync and Canvas LMS assignment import, a Pomodoro timer and PDF schedule export.
