# Compose Chant data and evidence contract

Current source of truth: JSON in the root index.html script with id chantData. Each stable ID maps to an edition. Read the actual current code before editing.

- Edition: title, dev, subtitle, verses, refs (each is [label, URL, relevance]); a new Vedic edition must specify prefixNote.
- Verse: title, description, meter, units (sum of weights in one line), yati (syllable boundary index or sorted array), lines.
- Line: sanskrit, roman, english, syllables.
- Syllable: roman, dev, weight (1 or 2), note (0, 1 or 2 in the current player). Vedic syllables also need accent (A, U, S, P). Current pedagogical map A→0, U/P→1, S→2. Non-Vedic entries must not have accent fields. No fixed Vedic note frequencies are implied.
- Shared verse loop: all lines must share the same syllable count and ordered weights. If this is untrue for a new source, change the engine to support line-specific timing and update the tests with justification; do not distort the Sanskrit.
- One matching option in chantSelect per catalog ID. Separate local storage key per ID. Classify explicitly; current player assumes non-Shiva = Vedic. Current presets use five instrument rows, each exactly units long, values 0/1/2. New musical architectures require engineering and updated tests.

## Evidence: quality/chant-evidence.json

Each catalog ID requires one entry. The four existing immutable legacy baselines were captured when the skill was introduced, without a new source audit. They can pass structural regression tests as-is but cannot grant a legacy exception to new or revised chant data.

For every new or changed edition:

- status: source-audited
- fingerprint: output of node scripts/check-chants.cjs --fingerprints, for the reviewed final edition. This is a non-cryptographic change detector, not security or proof of truth.
- mode: vedic, classical or other (consistent with engine)
- edition: exact identified source/recension/variant
- pitchProvenance: editorial-melody, editorial-accent-guide, recording-transcription, documented-notation or unpitched
- prefixPolicy: actual additions/omissions/variants and reasons
- reviewDate: YYYY-MM-DD; reviewedBy: actual reviewer identity or agent identifier, no fabricated credentials
- limitations: honest remaining uncertainty, including whether a qualified reciter checked the guide
- sourceChecks: list of {url, locator, finding, claims}. URL must be in refs. Claims use text, transliteration, translation, metre, quantity, phrasing, intonation. Each must have evidence; two independently corroborating text sources required. Different hostnames are a minimal automatic check, not proof of scholarly independence. Derivations such as original translation should cite underlying lexical/grammatical evidence and explain reasoning.
- expectedVerses: [{meter, boundaries:[indices], lines:[{syllables, weights:"121...", units, accents:"AUSP..."}]}]. Prepare independently by scanning the source, not by exporting the entered arrays. For non-Vedic omit accents.
- review: {text, prosody, intonation, arrangement, listening, device}. Describe specific completed checks, discrepancies, and any unavailable manual tests. Do not use vague pass/fail statements in place of findings.
- pitchSource (only if claiming documented or recorded pitch): {url, locator, method, rights, verification}. Include timestamps or notation page and technique; cite the source in refs.

Run the checker before pushing. The legacy exemptions are hardcoded to the existing edition fingerprints. New entries cannot claim legacy status. To revise an existing entry, perform the source audit and replace its record; do not edit legacy fingerprints in the checker. Review any change to the checker itself especially carefully. 

## Review rubric

Text and translation: primary source and independent corroboration, no silent substitutions. Prosody: independent syllable/quantity/phrase scan, counts consistent with each line. Intonation: edition-specific evidence and honest classification; no spurious Vedic accents. Musical quality: singable range, intelligible pulse, tasteful backing, no clipping or invented authenticity. Integration: existing chants intact, correctly selectable, storage isolated, references linked, repeat and tempo work. Manual browser/audio checks: document tested browsers/devices and limitations. 
