# Assessment by mimo-2.6-flash

# Week 03 Prompting
- Awarded: 1.5b out of 5b
- Commentary: Task 1 is complete and well-scoped: three valid frameworks (STAR, RACE, CRISP) were selected from the required source, with formulated prompts and a rationale report. Task 2 delivers prediction files and a comparison report, but omits two explicitly required elements: the visualization and the inference-time measurements. Tasks 3 and 4 were not attempted (no deliverables exist), leaving 3b of the available points unreachable.

## Task 1
- Awarded: 1b   (max 1b)
- Commentary: All required outputs are present: `formulated_prompts.txt` contains prompts for three frameworks (STAR, RACE, CRISP) — neither ROSES nor zero-shot — plus raw baseline variants, and `report.md` explains where they were found (frompting.com) and why each was chosen. The chosen prompts are directly usable for Task 2 and were in fact used there. Minor weakness: the report only implicitly covers "what you expect from it" and is quite brief, but the core requirements are satisfied.

## Task 2
- Awarded: 0.5b   (max 1b)
- Commentary: Six prediction files (RAW first/second/downgraded, STAR, RACE, CRISP) plus an evaluation script are stored, new sessions were started per prompt as hinted, and the report compares per-prompt accuracy with a table (100% raw vs 99.35% framework prompts vs 50.32% degradation test). However, two explicit requirements are missing: there is no visualization anywhere (report contains only a markdown table, no chart/image files), and inference times were never measured or reported — they appear nowhere in the week's files. Prompt/model identification metadata is only implicit in filenames and prose, not recorded in the data files themselves.

## Task 3
- Awarded: 0b   (max 1b)
- Commentary: No deliverables exist — only the assignment description `Task_3.md`. No new metric was proposed, implemented, or reported on.

## Task 4
- Awarded: 0b   (max 2b)
- Commentary: No deliverables exist — only the assignment description `Task_4.md`. No detailed analysis, tables/graphs, statistical-significance testing, or factor-based interpretation (prompts, model, coding agent) was produced.