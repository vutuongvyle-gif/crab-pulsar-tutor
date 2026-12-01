# English Curriculum Audit: Oxford English Grammar Course (Advanced) Match Report

- **Prepared:** 2026-11-21
- **Lesson Source of Truth:** `src/data/curriculum.ts` (27 English lessons across Monday, Tuesday, and Saturday of Weeks 1-9; `curriculum_modules_5_7.ts` contains no English lessons)
- **Reference Convention:** Section and **book page** numbers (`PDF page = book page + 12`)
- **Copyright Boundary:** The textbook, page images, and OCR outputs stay outside git. This report records only curriculum mapping analysis and unit names.

## Executive Summary

| Action | Lesson Count | Share | Definition |
| --- | ---: | ---: | --- |
| **Replace** | 6 | 22.2% | Rebuild the lesson directly around the matched grammar unit |
| **Augment** | 10 | 37.0% | Keep the writing-craft core and rebuild grammar mechanics and practice around the unit |
| **Keep** | 11 | 40.7% | No suitable book unit; keep the existing lesson unchanged |
| **Total** | **27** | **100%** | Full Weeks 1-9 English lesson inventory |

## Level Classification Criteria

*Oxford English Grammar Course: Advanced* targets B2-C1 adult learners. Each unit pairs a "revise the basics" section with "more about..." and "advanced points" extensions:

- **`fits`**: The "revise the basics" coverage matches Year 7 as written once sentences and vocabulary are adapted for ages 11-13.
- **`adapt`**: The grammar concept is relevant, but the textbook treatment is adult or academic. Keep the core rule, drop edge-case fine print, and write simpler age-appropriate examples.
- **`above`**: The topic sits well beyond Year 7 (formal register or rare syntactic structures). Exclude it and record the gap.

## Full Lesson Match Table (Weeks 1-9)

| Lesson ID | Current Topic | Best Book Unit(s) | Level | Action | Gaps / Notes |
| --- | --- | --- | --- | --- | --- |
| `w1-mon-sentence-architecture` | Sentence architecture & strong verbs | S1 basic sentence types (2-15); App. word order (305); P2 information structure (251-252) | fits (S1), above (P2) | **augment** | "Strong verbs" is style, not in the book. |
| `w1-tue-peel-paragraphs` | PEEL paragraphs | none | n/a | **keep** | Writing craft. |
| `w1-sat-extended-composition` | Extended composition | none | n/a | **keep** | Writing craft. |
| `w2-mon-compound-sentences` | Compound sentences, FANBOYS | S14 conjunctions (201-203); App. punctuation: commas between clauses (301) | fits | **replace** | Book covers `and`/`or`/`but` and double conjunctions; `for`/`yet`/`so` only lightly. |
| `w2-tue-topic-sentences` | Topic sentences | P2 information structure (251) | above | **keep** | Writing craft; P2 treatment is advanced. |
| `w2-sat-complex-sentences` | Complex sentences, subordination | S14 conjunctions (201, 204-205); S17 adverb clauses (240-242); S15 relatives basics (208-209) | fits / adapt | **replace** | S17 if-clauses beyond type 1 are above Year 7. |
| `w3-mon-apostrophes` | Apostrophes | S9 possessive structure (130-131); App. contractions (303), punctuation: apostrophes (302) | fits | **augment** | Already has 10 MC + simulator; add book-style items only. |
| `w3-tue-counterarguments` | Counterarguments & rebuttals | P2 discourse markers: concession / counter-argument (262-269) | adapt | **augment** | Three-stage concession pattern fits well; simplify vocabulary. |
| `w3-sat-peel-paragraphs` | PEEL (again) | none | n/a | **keep** | Writing craft. |
| `w4-mon-confused-words` | Commonly confused words | S12 adjective or adverb (173), like/as (189); S13 confusable prepositions (197-198); App. British/American (311-312) | adapt | **augment** | Homophones (`their`/`there`/`they're`) are spelling, not in the book. |
| `w4-tue-evidence-elaboration` | Evidence & elaboration | P2 discourse markers: giving examples (262-269) | adapt | **keep** (light augment possible) | Mostly writing craft. |
| `w4-sat-persuasive-writing` | Persuasive writing | P2 emphasis (260-261), discourse markers | above | **keep** | Rhetorical devices are not grammar. |
| `w5-mon-active-passive-voice` | Active vs passive | S6 passives (78-81) | fits (78-81), above (82-85) | **replace** | Complex passives (82-85) skipped. Keep the existing voice simulator. |
| `w5-tue-paragraph-transitions` | Transition words | P2 linking clauses with conjunctions and adverbs (254-256); discourse markers (262-269) | adapt | **replace** | Direct match for clause linking and discourse transitions. |
| `w5-sat-precision-and-voice` | Precision & conciseness | P2 ellipsis (276-280); S12 adverb position (179-180) | adapt / above | **augment** | Lesson had 0 practice items at audit time. |
| `w6-mon-verb-tense-consistency` | Verb tense consistency | S4 simple past & past progressive (41, 46-47); past perfect (51-52); S14 tense simplification (204-205) | fits | **augment** | Rebuilt 2026-11-21 on the requested video; add book-style items to reach 10 MC. |
| `w6-tue-compare-contrast` | Comparing & contrasting structures | S12 comparison (181-186); P2 linking (254-256); App. punctuation (301) | fits (181-182, 254), adapt (184-186) | **augment** | Keep block vs point-by-point structure (writing craft). |
| `w6-sat-show-dont-tell` | Show, don't tell | S12 adjective or adverb (173), adjective order (174), participles as adjectives (176), `as ... as` (181) | fits / adapt | **augment** | Keep figurative language (metaphor, personification); not in the book. |
| `w7-mon-pronoun-agreement` | Pronoun-antecedent agreement | S9 personal pronouns (134-135), reflexives (136-137), singular `they` (139); P2 pronoun problems (253) | fits | **replace** | Direct grammar coverage across S9 and P2. |
| `w7-tue-strong-conclusions` | Conclusions | P2 discourse markers: summing up (262-269) | adapt | **keep** | Writing craft. |
| `w7-sat-dialogue-punctuation` | Dialogue punctuation | App. punctuation: quotation marks (302); S16 indirect speech basics (218-219) | fits (punctuation), adapt (S16) | **augment** | Direct-to-reported speech is a natural extension. |
| `w8-mon-parallel-structure` | Parallel structure | S14 `and`/`or` (202), double conjunctions (203); P2 ellipsis after `and`/`but`/`or` (280), mixed structures (275) | fits / adapt | **replace** | Strong alignment with S14 and P2. |
| `w8-tue-introductions-hooks` | Introductions & hooks | P2 fronting (257) | above | **keep** | Writing craft. |
| `w8-sat-cohesion-and-transitions` | Cohesion & sentence variety | P2 linking (254-256), pronoun problems (253), fronting (257) | adapt | **augment** | Overlaps with `w5-tue`; vary the examples. |
| `w9-mon-capitalisation-review` | Capitalisation & proper nouns | none (the book does not teach capital letters) | n/a | **keep** | Outside textbook scope. |
| `w9-tue-argument-essay-structure` | Argument essay structure | P2 discourse markers (262-269) | adapt | **keep** | Writing craft. |
| `w9-sat-portfolio-polishing` | Portfolio polishing | P2 mixed structures (275), reading complicated sentences (270-273) | above | **keep** | Review lesson. |

## Excluded Book Units (Out of Scope)

The following units were left unused because they are above Year 7 level or do not map to an existing lesson slot:

- **S5** modal verbs (58-77)
- **S7** infinitives and *-ing* forms (88-109)
- **S8** phrasal and prepositional verbs (110-123)
- **S10-S11** determiners and quantifiers (142-171)
- **S16** subjunctives and *that*-clauses (224-229)
- **S17** conditionals beyond type 1 (236-239)
- **Part 2** advanced discourse topics (inversion, cleft sentences, spoken grammar, politeness, headlines)

> **Future expansion note:** S5, S10, and S11 contain Year 7-appropriate "revise the basics" pages and are viable candidates for new lessons in later terms. Existing lesson IDs, dates, and weeks remain fixed to preserve student progress records.

## Implementation Pilot: Week 6 (Built First)

1. **`w6-mon-verb-tense-consistency` (augment):** Added book-style grammar items (error spotting and gap-fill with past perfect + time conjunctions) to bring practice to 10+ four-option questions while retaining the video, simulator, and concept check from 2026-11-21.
2. **`w6-tue-compare-contrast` (augment):** Retained block vs point-by-point paragraph structure; rebuilt the language focus around comparatives (`as ... as`, `-er`/`more`, `much`/`far` + comparative) and contrast linkers (`whereas`/`while`/`although` vs `however`, avoiding comma splices), paired with an interactive sorting/linking lab.
3. **`w6-sat-show-dont-tell` (augment):** Retained show-don't-tell and figurative language; added descriptive grammar (adjective vs adverb, adjective order, *-ed/-ing* adjectives, and `as ... as` similes).

**Level calibration applied to Week 6:** S12 pages 173, 174, 176, 181, 182 and linking page 254 fit Year 7 directly with simplified sentences. Pages 184-186 (relative comparatives such as "the faster of the two") were capped at one introductory item, and adult textbook contexts (advertising, politics) were replaced with school, sport, and family scenarios.

