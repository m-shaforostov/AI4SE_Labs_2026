# Assessment by mimo-2.6-flash

## Week 04 Requirements — Task 1
- Awarded: 5b out of 5b
- Commentary: The submission is a single, neatly organized LangGraph pipeline (deterministic loader → LLM extractor → LLM refiner → LLM reviewer with a bounded feedback edge → deterministic writer) using three distinct allowed models (`gpt-4.1-nano`, `gpt-4o-mini`, `gpt-5-nano`) with strict Pydantic/Structured-Outputs validation of every LLM response. All 5 ANS and all 9 OS requirements are met (sum 4.97b, reported as 5b): every OS spec is enforced by prompt text, schema validation, deterministic checks, and/or the reviewer node, and a generated `requirements.md` is delivered. The main weakness is output quality rather than network design — the produced document cites only 9 of 20 corpus documents (a gap the report honestly documents), the blacklist is empty, and the report references a test suite and an audit file that are not present in the submitted directory.

| SPEC | IS_MET | POINTS | COMMENTARY |
|---|---|---|---|
| ANS1. At least 3 agentic (LLM-invoking) nodes | Yes | 0.4 | |
| ANS2. At least 1 deterministic (non-AI) node | Yes | 0.4 | |
| ANS3. At least 1 feedback loop | Yes | 0.4 | |
| ANS4. At least 3 different LLM models | Yes | 0.4 | |
| ANS5. Implemented in Python's LangGraph framework | Yes | 0.4 | |
| OS1. Single structured document | Yes | 0.33 | |
| OS2. Unique identification of each requirement | Yes | 0.33 | |
| OS3. No (semantically) duplicate requirements | Yes | 0.33 | |
| OS4. Tracing - for each requirement, from which input documents was it derived? | Yes | 0.33 | |
| OS5. Each requirement should have a short descriptive name and a paragraph-long explanation | Yes | 0.33 | |
| OS6. Each requirement should have assigned its priority; priority scale should be explained in the document | Yes | 0.33 | |
| OS7. Consistency across requirements - consistent language and vocabulary, no semantically contradictive/conflicting requirements | Yes | 0.33 | |
| OS8. Completeness - Make sure not to ignore requirements from the input documents | Yes | 0.33 | |
| OS9. Blacklist - if an identified requirement is discarded because it is confiting, or nonsensical, it should also be recorded in separate section with explanation why it was discarded | Yes | 0.33 | |

### Evidence for each met requirement

<!-- For every met requirement, provide:
     **ANSx / OSx** - <file:line> — <symbol/function/field/prompt-line> — <one sentence explaining why this satisfies the requirement>
     Leave COMMENTARY blank in the table for met rows; only fill COMMENTARY for rows that are NOT met.
-->

- **ANS1** - `requirements_network.py:317,331,340` — `Network.extractor`, `Network.refiner`, `Network.reviewer` — Three separate graph nodes each invoke the OpenAI API through `Network.ask` (`requirements_network.py:287`, `client.chat.completions.create`), satisfying "at least 3 agentic nodes".
- **ANS2** - `requirements_network.py:312,351` — `Network.loader`, `Network.writer` — The loader does deterministic file I/O (`load_corpus`, line 152) and the writer deterministically renders Markdown/audit JSON (lines 351–388) with no LLM involvement.
- **ANS3** - `requirements_network.py:266-269,398` — `review_route` + `builder.add_conditional_edges('reviewer', ...)` — The reviewer's pass/fail/issues result routes back to `refiner` for revision (capped at 2 refinement passes) instead of `writer`, forming a real feedback loop; the delivered document records the trace `loader -> extractor -> refiner -> reviewer -> refiner -> reviewer -> writer` (report.md:159).
- **ANS4** - `requirements_network.py:23,431-432` — `MODELS = {'extractor': 'gpt-4.1-nano', 'refiner': 'gpt-4o-mini', 'reviewer': 'gpt-5-nano'}` — Three distinct models, all drawn from the assignment's allowed list (`ALLOWED_MODELS`, line 19), with a runtime assertion that exactly three distinct allowed models are configured.
- **ANS5** - `requirements_network.py:12,390-401` — `from langgraph.graph import END, START, StateGraph`; `Network.graph` — The workflow is built with LangGraph's `StateGraph`, `add_node`, `add_edge`, `add_conditional_edges`, `compile()`, and executed via `invoke({}, {'recursion_limit': 10})` (line 434).
- **OS1** - `requirements_network.py:50-51,356-382` — `REFINE_PROMPT` "OS1: Produce content for ONE structured requirements document..." + `Network.writer` — The refiner is prompted to produce one document's content and the deterministic writer renders exactly one structured Markdown file (`requirements.md`) with fixed sections (Priority scale, Sources, Requirements, Blacklist, Review status).
- **OS2** - `requirements_network.py:52,118,253-255` — `REFINE_PROMPT` "OS2: Assign each final requirement a unique ID REQ-001..."; `Requirement.id` pattern `^REQ-\d{3,}$`; duplicate-ID check in `validate_draft` — Unique IDs are both prompted and hard-validated; the output contains distinct `REQ-001` … `REQ-008` (`requirements.md:34,43,52,61,70,79,88,97`).
- **OS3** - `requirements_network.py:53-54,82,250-263` — `REFINE_PROMPT` "OS3: Detect and merge semantic duplicates; preserve the union of their sources and candidate_ids" + reviewer OS3 check + `validate_draft` lineage/source-union checks — Duplicate merging is required in the refiner prompt, independently checked by the reviewer, and structurally guarded so merges cannot lose sources; the eight output requirements cover disjoint feature areas.
- **OS4** - `requirements_network.py:34-35,231,215-219` — `EXTRACT_PROMPT` "OS4: Trace every candidate to the exact supplied source document ID(s); never invent sources" + `response_schema` source-ID enums + `check_sources`/`canonical_source` — Source IDs are constrained at generation time to actual input file IDs and re-validated afterwards, and every output requirement carries a `**Sources:**` list (e.g. `requirements.md:40,49`).
- **OS5** - `requirements_network.py:41,57-58,362-363` — `REFINE_PROMPT` "OS5: Give every final requirement a short descriptive name and a paragraph-long explanation"; `Candidate.name/explanation` fields — Both name and paragraph-length explanation are schema-enforced (min_length=1) and rendered as `### REQ-00X — <name>` plus the explanation paragraph (e.g. `requirements.md:34-41`).
- **OS6** - `requirements_network.py:25-29,59-61,357` — `PRIORITIES` scale dict, `REFINE_PROMPT` "OS6: Assign High, Medium or Low priority using the provided priority_scale", writer heading `## Priority scale` — Each requirement gets a `High/Medium/Low` priority and the writer explicitly explains the three-level scale in the document (`requirements.md:3-7`, `requirements.md:36`).
- **OS7** - `requirements_network.py:62-65,88-89` — `REFINE_PROMPT` "OS7: Use consistent English and terminology. Resolve conflicts only when supported by source decisions...; if a conflict cannot be resolved, record an unresolved issue..." + reviewer OS7 contradiction check — Consistent vocabulary and non-contradiction are required by prompt, with unresolvable conflicts routed to an `unresolved_issues` list instead of contradictory final demands, and verified by the reviewer.
- **OS8** - `requirements_network.py:36-40,322-324,257-259,90-91` — `EXTRACT_PROMPT` "OS8: Read ALL provided documents in FULL..."; extractor raises if `considered_documents != expected`; `validate_draft` requires every candidate ID to appear in a final requirement or blacklist; `REVIEW_PROMPT` OS8 full-corpus gap check — Completeness is addressed by multiple network elements (acknowledgement check, candidate-lineage completeness check, reviewer comparison against all documents), even though the delivered document itself cites only 9 of 20 sources (acknowledged in report.md:174-196; per Task_1.md the output need not meet OS perfectly if the spec is addressed by network elements).
- **OS9** - `requirements_network.py:70-73,123-125,366-373` — `REFINE_PROMPT` "OS9: Put requirements discarded as conflicting or nonsensical in a separate blacklist, each with name, explanation, sources, candidate_ids and a concrete reason"; `Discarded` schema with required `reason`; writer renders a dedicated `## Blacklist` section — A separate blacklist section with per-entry discard reasons is mandated by the refiner prompt, schema-enforced, checked by the reviewer, and rendered in the output (`requirements.md:106-108`; empty because no candidates were discarded in this run).
