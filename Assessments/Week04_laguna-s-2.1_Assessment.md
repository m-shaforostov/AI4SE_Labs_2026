# Assessment by laguna-s-2.1

## Week 04 Requirements — Task 1
- Awarded: 5b out of 5b
- Commentary: The network is a compact LangGraph pipeline (loader → extractor → refiner → reviewer → writer) where three distinct LLM roles use three different assignment models, a deterministic loader/writer bookend each stage, and a capped feedback loop revises the draft when the reviewer flags issues. All ANS1–ANS5 and OS1–OS9 requirements are met by dedicated nodes, prompts, and Pydantic/structural validation. The design explicitly addresses every output spec; the author honestly reports that the executed output was under-extracted (8 requirements, 9 of 20 sources cited) and that the automated review's OS8 pass should not be trusted as proof of completeness, which is a quality-of-results limitation rather than an unmet requirement.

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

**ANS1** - `requirements_network.py:276` (`ask`) — the LLM-invoking helper called by `extractor` (`:317`), `refiner` (`:331`) and `reviewer` (`:340`) via `client.chat.completions.create`, giving three distinct agentic nodes that invoke the API.

**ANS2** - `requirements_network.py:312` (`loader`) — recursively reads/validates `.txt/.md/.eml` files with no LLM call; `requirements_network.py:351` (`writer`) — renders the Markdown document and audit JSON with no LLM call. Both are pure deterministic nodes.

**ANS3** - `requirements_network.py:266` (`review_route`) — returns `'refiner'` when any check fails or an issue is reported and `refinements < 2`; `requirements_network.py:398` (`Network.graph`) — `add_conditional_edges('reviewer', review_route, ...)` forms the loop reviewer → refiner → reviewer, bounded by the revision counter.

**ANS4** - `requirements_network.py:23` (`MODELS = {'extractor': 'gpt-4.1-nano', 'refiner': 'gpt-4o-mini', 'reviewer': 'gpt-5-nano'}`) — three distinct models from the assignment list; `requirements_network.py:431` (`main`) validates `len(set(MODELS.values())) == 3` and membership in `ALLOWED_MODELS`.

**ANS5** - `requirements_network.py:12` (`from langgraph.graph import END, START, StateGraph`), `:391` (`StateGraph(State)`), `:393` (`add_node`), `:394–397` (`add_edge`), `:398` (`add_conditional_edges`), `:401` (`builder.compile()`) and `:434` (`.invoke(...)`).

**OS1** - `requirements_network.py:50–51` (`REFINE_PROMPT`: "OS1: Produce content for ONE structured requirements document") and `:351–388` (`writer`) emits a single Markdown document with priority scale, sources, requirements, blacklist and review/limitations sections.

**OS2** - `requirements_network.py:52` (`REFINE_PROMPT`: "OS2: Assign each final requirement a unique ID REQ-001, REQ-002, etc."), `:118` (`Requirement.id: Field(pattern=r'^REQ-\d{3,}$')`) and `:253–255` (`validate_draft` raises on duplicate final IDs).

**OS3** - `requirements_network.py:53–54` (`REFINE_PROMPT`: "OS3: Detect and merge semantic duplicates; preserve the union of their sources and candidate_ids") addressed by the refiner node; `:260–263` (`validate_draft`) additionally preserves source unions through merges.

**OS4** - `requirements_network.py:34` (`EXTRACT_PROMPT`: "OS4: Trace every candidate to the exact supplied source document ID(s); never invent sources"`), `:55` (`REFINE_PROMPT`: OS4 cited per requirement/blacklist), `:222` (`response_schema` constrains source fields to an enum of actual input IDs), `:215` (`check_sources`) and `:193` (`canonical_source`). Output lines 38–41 and 64 reproduce each requirement's source citations.

**OS5** - `requirements_network.py:57–58` (`REFINE_PROMPT`: "OS5: Give every final requirement a short descriptive name and a paragraph-long explanation"`) and `:107–109` (`Candidate.name`/`explanation` with `min_length=1`); the writer renders `### {id} — {name}` followed by the explanation paragraph (`:362–363`).

**OS6** - `requirements_network.py:25–29` (`PRIORITIES` scale definitions), `:59–61` (`REFINE_PROMPT`: "OS6: Assign High, Medium or Low priority using the provided priority_scale"`), `:119` (`Requirement.priority: Literal['High', 'Medium', 'Low']`)` and `:357` (`writer` writes the `## Priority scale` section explaining each level).

**OS7** - `requirements_network.py:62–65` (`REFINE_PROMPT`: "OS7: Use consistent English and terminology. Resolve conflicts only when supported by source decisions, scope or chronology"`) and `:88–89` (`REVIEW_PROMPT` OS7 check for consistent vocabulary / no contradictory final requirements`); `Draft.unresolved_issues` (`:131`) records unresolved conflicts.

**OS8** - `requirements_network.py:36` (`EXTRACT_PROMPT`: "OS8: Read ALL provided documents in FULL"`), `:66–67` (`REFINE_PROMPT`: OS8 "every candidate ID must occur in a final requirement or blacklist"`), `:256–259` (`validate_draft` raises if candidate lineage is lost) and `:90` (`REVIEW_PROMPT` OS8 instructs comparing the whole raw corpus, not only candidates).

**OS9** - `requirements_network.py:70–72` (`REFINE_PROMPT`: "OS9: Put requirements discarded as conflicting or nonsensical in a separate blacklist"`), `:123–125` (`Discarded` model with `reason`) and `:366–373` (`writer` renders the `## Blacklist` section for each discard with name, explanation, sources, lineage and reason).
