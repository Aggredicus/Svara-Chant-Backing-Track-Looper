---
name: compose-chant
description: Compose Chant — required for adding, revising, translating, arranging, transcribing or importing any chant, mantra, stotra, song, variant, meter, svara or lyric timing in this repository. Research the source tradition, create an evidence record, implement the synchronized score, and run the quality gate.
---

# Compose Chant

Use this skill before touching chant content or adding a chant selector option. It is a research-and-engineering workflow, not authority to invent sacred text or melody.

## 1. Establish the edition

- Identify title, tradition, language, source text, exact verse/passage number, recension/śākhā or performance lineage where applicable. Identify attributed author/seer and deity only when supported.
- Obtain a primary text or critical edition and an independent corroborating text; consult a relevant prosody/phonetics source and a documented recording or notation where available. Open and inspect the exact passage, not a search snippet. Record precise locators, source URLs, what each supports, and discrepancies.
- Do not conflate a Saṃhitā reading, metrically reconstructed text, liturgical prefix/suffix, modern adaptation or regional version. If adding variants, give them distinct IDs, labels and evidence. Preserve sandhi and written accent marks; flag normalization. Do not silently insert or drop oṃ, vyāhṛtis, bīja syllables or concluding formulas.
- Use public-domain text or material you have rights to use. Do not copy a modern copyrighted translation, recording, score or lyric text without authorization. Link to listening resources rather than bundling them when rights are unclear.
- If essential source text, metre or pronunciation cannot be verified, stop the release of that edition. Provide a documented draft/limitations instead of fabricated certainty.

## 2. Establish the linguistic score

- Transcribe Devanagari, generate accurate IAST (not Hindi-style schwa deletion), and produce an original, grammatical English translation. Cross-check all three against the source. Compare each syllable with the continuous Sanskrit and IAST, including conjuncts, anusvāra/visarga, avagraha, long vowels and word boundaries.
- Determine the metre from cited tradition and independently scan each pāda/line. Record syllable counts, laghu/guru sequence, yati or pāda boundaries, optional final heaviness, and unusual variants. Quantity rules: short open syllable normally light; long vowel, anusvāra, visarga, or consonant closure normally heavy; note tradition-specific exceptions. Distinguish syllabic metre from mātrā count, tāla, tempo and actual measured durations. Never force a text into the expected count.
- Build a separate metrical audit record from the source before entering the app data; compare it afterward. A copied array is not independent verification.

## 3. Choose intonation and music honestly

- **Vedic:** identify the śākhā and exact accented text. Distinguish lexical udātta from surface recitation, anudātta, dependent/independent svarita and pracaya where relevant. Compare each accent mark to the source and check contextual rules. Do not use a devotional rāga as though it were Vedic accent. The existing A/U/S/P three-register guide is an editorial approximation; fixed semitone intervals and durations are not universal. Default to no instrumental backing, drone or count-in. Offer optional practice backing separately.
- **Classical stotra/devotional song:** do not add Vedic accents unless the chosen source actually prescribes them. Identify a documented melody/rāga/tāla/lineage when supported; otherwise compose an original practice arrangement and label it as such. Respect meter, phrase cadences, breath and vocal range.
- **Other chant traditions:** research their own phonology, pitch and rhythm; do not route automatically through the Vedic engine.
- For a recording transcription, record source URL, performer/tradition, timestamps, tuning/tonic, pitch/time extraction method, manual listening checks, ornaments and uncertainty. For notation-based melody cite score location. Verify rights. No audio access means no claim of measured transcription; no invented recordings or exact Hz.
- Use a movable tonic, clear pitch labels and stable syllable-to-note alignment. Optional Vīṇā, Bherī, Mṛdaṅga, Kāhala and Ghaṇṭā tracks must serve the chant, with restrained mix and no clipping. Label synthesized timbres. No playback of external recordings without rights.

## 4. Integrate safely

Read the current `index.html` and [data contract](references/data-contract.md). Add a stable catalog ID, matching selector, references, and an independently prepared record in `quality/chant-evidence.json`. Preserve all previous editions and per-chant storage keys. New Vedic entries require a specific prefix note. The current engine treats all IDs except shiva as Vedic: extend routing explicitly for new non-Vedic editions and add tests; do not merely rename an ID. Likewise the current loop assumes a common weight pattern within a verse, and only three pitch indexes. Extend the model and tests before using other patterns, ornamentation or additional pitches. Do not shoehorn the chant into a limited engine.

Keep the root HTML standalone, local-first and mobile-friendly. Preserve singer view, highlighting, start/stop, count-in, whole/verse/line repeats, live tempo/tap tempo and preset import/export. Keep external references as safe links. Avoid third-party scripts, credentials and network audio dependencies. Update README with the new edition, provenance, sources and known limits. 

## 5. Required quality gate

1. Run `node scripts/check-chants.cjs --fingerprints` to obtain a regression checksum for the final edition; update only its evidence entry after the independent audit. Do not change the legacy baseline or weaken checks to make a failure pass.
2. Fill all required evidence fields described in the data contract. Record actual source findings; never invent access, review, recording analysis, or a human sign-off. Use `source-audited` for a completed documented source audit, not as a claim of expert certification. Existing legacy entries are not automatically authenticated.
3. Run `node scripts/check-chants.cjs`. Fix failures. Add regression tests for new functionality and negative cases when expanding the model. CI must be green before merging.
4. Manually compare every line and accent against sources again; verify the English meaning, correct quantities and boundaries. Have a qualified reciter review Vedic performance where available. Document whether independent reciter review was obtained; if not, explicitly label the guide as pedagogical.
5. Open in a real browser at desktop and phone viewport; play every line, check sound and visual synchronization, live BPM and tap changes, repeat scope, verse transitions, stop/restart and saved settings. Test audio with a physical phone when possible, including speaker volume and background/resume. Inspect clipping, navigation and layout. Report tests actually run; document any unavailable device/audio checks and avoid declaring production audio verified.
6. Review diff for only intended changes, with no silent changes to other chants. Submit a concise source/QA summary, actual findings, limitations, and links. Prefer a PR with passing checks; do not bypass the quality gate.

The deterministic checker cannot establish Sanskrit correctness, lineage, authenticity, audio quality or the truth of a source claim. Those require evidence and informed review. Never equate a green check with spiritual or scholarly authority.
