---
title: LogicPuzzleX
category: Constraint satisfaction and SAT
summary: A Sudoku solver that shows its reasoning, comparing a ladder of search and propagation techniques with a propositional DPLL solver, and running entirely in the browser.
order: 4
year: 2026
context: CSE440 Artificial Intelligence, North South University
team: Team of four
role: Puzzle modelling, constraint propagation and the puzzle generator.
problem: Textbook CSP techniques are usually taught as pseudocode. This project measures what each one actually buys on real puzzles and shows the search as it happens.
evidence:
  - value: 23×
    label: fewer search nodes with MRV than with forward checking (paired median, 1,000 puzzles)
  - value: 1,000 / 1,000
    label: puzzles solved by maintaining arc consistency within the 10 s limit
  - value: 100%
    label: of generated 9×9 puzzles proved to have a unique solution
evidenceNote: Measured on a 4-vCPU Kaggle session, median of three runs per puzzle. The solvers are pure Python, so times compare techniques, not absolute speed. Sudoku is complete; Kakuro is planned and not yet implemented.
stack: [Python, FastAPI, Pyodide / WebAssembly, Web Workers, JavaScript, pytest, GitHub Actions]
repo: https://github.com/rayedriasat/logic-puzzle-x
demo: https://rayedriasat.github.io/logic-puzzle-x/
cover: ../../assets/projects/lpx-app.jpg
coverAlt: The LogicPuzzleX app. A 9×9 Sudoku grid with candidate digits pencilled into empty cells, an algorithm picker, solve statistics, and a replay timeline of propagation steps.
detailPage: true
---

## The problem

Constraint-satisfaction techniques such as forward checking, minimum remaining values and arc consistency are usually presented as pseudocode with a promise that each one helps. LogicPuzzleX tests those promises on a large set of rated puzzles and lets you watch the solver work: candidates disappear as constraints propagate, and cells flash when the search backtracks.

## Why it was interesting

The same puzzle can be written several ways: as binary "not equal" constraints, as global all-different constraints, or as a propositional formula for a SAT solver. Each formulation changes how much the solver can deduce before it has to guess. Measuring that, rather than asserting it, was the point.

## What I did

This was a four-person team project. My part was puzzle modelling, constraint propagation and the puzzle generator. Teammates: Md Shihabul Alam Shihab (CSP engine and search), Rifat Imtiaze Ruddro (logic track, explanations and experiments) and Sayma Akhter Snigdha (web app, demo video and integration).

## System

Each puzzle becomes a factor graph of variables, domains and constraints. A single backtracking search is extended step by step:

- naive backtracking
- forward checking
- minimum remaining values (MRV), with a degree tie-break
- least constraining value (LCV)
- maintaining arc consistency (AC-3 after every assignment)
- global all-different reasoning with hidden singles
- a CNF encoding solved with DPLL and unit propagation

Every deduction can be explained in plain English. The generator produces puzzles graded from Easy to Extreme and proves uniqueness by DPLL entailment up to 9×9.

The static website runs the same Python solver in the visitor's browser with Pyodide in Web Workers, so it needs no server.

## Results

![Search nodes per algorithm, split into easy, medium, hard and extreme difficulty buckets, on a log scale.](../../assets/projects/lpx-e1.jpg)

- MRV gave the largest single improvement: 23 times fewer nodes than forward checking (paired median). No other step reached 3 times.
- Maintaining arc consistency solved all 1,000 puzzles, with a median of 44 ms and a worst case of 634 ms.
- With hidden singles, every easy puzzle and 18% of extreme puzzles were solved without a single backtrack.
- Two results the team had not predicted: LCV added nothing on these puzzles, and arc consistency roughly halved the nodes yet ran slower than MRV.
- At 16×16, only the configuration with hidden singles finished, in a median of 208 ms.

## Limitations

- Only the Sudoku track is complete. Kakuro is planned and not yet implemented.
- At 16×16, uniqueness rests on the solver finding no second solution, because the DPLL solver has no clause learning and cannot finish that proof.
- The browser build downloads about 12 MB of Pyodide on first visit and solves roughly three times slower than native Python.
