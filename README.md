# Svara Chant Backing Track Looper

**Śiva Mānasa Pūjā (शिवमानसपूजा)** — a mobile-friendly, standalone Sanskrit chant companion for singers and ceremony leaders.

## [Open the live demo](https://aggredicus.github.io/Svara-Chant-Backing-Track-Looper/)

### Getting started

1. Open the live demo on a phone or computer and tap Play to enable browser audio.
2. Choose a comfortable movable Sa and tempo (40–160 BPM). Use the slider, type a BPM, or tap the footer's Tap button repeatedly to match a rhythm. The Tap follows setting selects quarter-note beats or individual mātrā pulses. Tempo adjusts during playback without restarting a line. Enable the count-in and pitch guide as needed.
3. Follow the highlighted syllables in Sanskrit or IAST transliteration, with optional svara, Western pitch names and English meaning.
4. Use line repetition to teach phrases. Check Enable looping and choose Whole hymn or Current verse only for continuous replay; uncheck to play through to the end and stop.
5. Open the sequencer to adjust instrument volumes, mute tracks, and cycle individual pulses through silent, normal and accented strokes. Save or export your own presets.

### Included

- Five verses, twenty lines, five verse-specific backing patterns.
- Laghu/guru pulse timing: 30 pulses per line for verses 1–4 and 22 for verse 5.
- Synthesized Vīṇā, Bherī, Mṛdaṅga, Kāhala and Ghaṇṭā, plus optional drone and pitch guide.
- Editable sequencer, adjustable tempo and tonic, count-in, repeats and singer view.
- References and listening resources embedded in the application.

### Offline use and hosting

The entire application is in [index.html](index.html). Download that file and open it in a modern browser for offline use; the external reference links require internet access. No build step, package installation, account, or audio samples are required. Audio is generated locally with Web Audio; browser interaction is required to start playback. Presets are saved locally where browser storage is available. Phones do not automatically synchronize playback with one another.

GitHub Pages is configured to publish from the root of `main` by the repository owner. No custom deployment workflow is required for this configuration.

### Text and musical authenticity

The traditional five-verse Sanskrit text is presented with IAST and English translation. Verses 1–4 use Śārdūlavikrīḍita metre; verse 5 uses Mālinī. The practice melody and instrumental arrangements are editorial, not verified transcriptions of a historical melody or a commercial recording. Synthesized instruments are approximations. The application does not assign Vedic accents to this classical stotra.

### Recommended references

- [Kanchi Kamakoti Peetham — traditional recitation](https://kamakoti.org/kamakoti/details/shiva%20manasa%20puja%20audio.htm)
- [Siddha Yoga — Śrī Śiva Mānasa Pūjā](https://www.siddhayoga.org/practices/chanting/hymns/shiva-manasa-puja/)
- [Sampradaya Vidya — Sanskrit chanting](https://www.sampradayavidya.org/our-syllabus/Track3/shivamanasapujastotram)
- [Andrew Ollett — Sanskrit and Prakrit metres](https://www.columbia.edu/~aso2101/meters/index.html)
- [David Clarke — Rāgs Around the Clock](https://doi.org/10.11647/OBP.0313)
- [Humdrum — Bhātkhaṇḍe notation](https://www.humdrum.org/rep/bhatk/)
- [Chitrapur Math — traditional pronunciation resources](https://chitrapurmath.net/)
- [Aditya Gadhvi — contemporary rendition](https://music.apple.com/us/song/1876885051)

See the application's reference section for additional sources. External recordings are not bundled.

ॐ नमः शिवाय

## Chant library — Gāyatrī

Choose a chant from the new dropdown at the top. Each chant/reading has independent saved presets. Śiva Mānasa Pūjā retains its existing arrangement. The Gāyatrī default is the transmitted Śākala Ṛgveda 3.62.10 (7+8+8 syllables, nicṛd-gāyatrī); the alternate 8+8+8 reading with vareṇiyam follows the academic metrical restoration. The 37/38 pulses are an editorial one/two-unit duration model, not a prescribed Vedic tāla. The common liturgical prefix oṃ bhūr bhuvaḥ svaḥ is identified separately, not included in timed playback.

The accented text, U/A/S/P labels (udātta, anudātta, svarita, pracaya), and simplified pitch guide are distinct from a traditional oral rendition. The guide uses adjustable middle register and illustrative ±2 semitone intervals, with a high-to-middle svarita step; exact traditional phonetics, pitch, intervals and timing must be learned from a qualified reciter. Default Original is unaccompanied apart from the synthetic pitch guide; Sparse and Full provide optional modern practice backing. The reconstructed reading's surface accents are extrapolated, not an attested oral version.

### Gāyatrī sources

- [IGNCA Vedic Heritage Portal — Śākala RV 3.62, audiovisual recitation](https://vedicheritage.gov.in/samhitas/rigveda/shakala-samhita/rigveda-shakala-samhita-mandal-03-sukta-062/)
- [GRETIL — Aufrecht accented Ṛgveda, RV_3,062.10](https://gretil.sub.uni-goettingen.de/gretil/corpustei/transformations/html/sa_Rgveda-edAufrecht.htm)
- [Vedshala — accented Devanagari and VS 36.3](https://vedshala.org/gayatri-mantra)
- [UT Austin — Van Nooten & Holland, metrically restored text, RV 3.062.10a–c](https://lrc.la.utexas.edu/books/rigveda/RV03)
- [An analysis of Ṛgvedic recitation, Bulletin of SOAS](https://www.cambridge.org/core/journals/bulletin-of-the-school-of-oriental-and-african-studies/article/abs/an-analysis-of-rgvedic-recitation/23EC415E2C7B0DDE0106D57844DE5D6C)
- [Handbook of Comparative and Historical Indo-European Linguistics — surface accent systems](https://ebrary.net/106996/economics/surface_systems)
- [UNESCO — Tradition of Vedic chanting](https://ich.unesco.org/en/RL/vedic-chanting-00062)

## Mahāmṛtyuñjaya Mantra — Tryambaka (Ṛgveda 7.59.12)

Select Mahāmṛtyuñjaya Mantra from the chant menu. The Śākala transmitted text is retained, including the Vedic accent signs. The Anuṣṭubh stanza has 32 syllables (7+8+9+8 in the transmitted wording). Van Nooten & Holland restore four eight-syllable pādas through tríyambakaṃ and urvārukám 'va; that reconstruction is documented but is not the app's sung text. The 51-pulse cycle is an editorial laghu/guru practice model, not a traditional fixed tāla or measured recording. Oṃ is a common liturgical prefix outside the verse and is not timed here. Default playback loops the whole stanza with a synthetic accent guide; optional accompaniment uses the existing five-instrument sequencer. The initial independent svarita is treated with the same simplified contour as other svaritas; this is not a lineage-certified realization. Presets are saved independently for each chant.

### References

- [IGNCA Vedic Heritage Portal — Śākala 7.59, verse 12](https://vedicheritage.gov.in/samhitas/rigveda/shakala-samhita-2/mandal-07/rigveda-shakala-samhita-mandal-07-sukta-059/): primary text, traditional recitation, seer, deity and metre.
- [Vedshala — RV 7.59.12](https://vedshala.org/rigveda/7/59/12): accented Saṃhitā and Pada text.
- [Van Nooten & Holland — metrically restored Ṛgveda, Book 7](https://lrc.la.utexas.edu/books/rigveda/RV07): RV 7.059.12a–d.
- [Rig-Veda metrical comparison](https://meluhha.com/rv/verse.pl?v=7.59.12): compare transmitted and restored readings.

The Vedic recitation references above also apply to this practice edition.

## Contributing new chants: Compose Chant

All chant additions and revisions must follow the [Compose Chant skill](.agents/skills/compose-chant/SKILL.md) and [repository agent instructions](AGENTS.md). The skill is discoverable by Codex and compatible Agent Skills clients, with explicit instructions for other coding agents in AGENTS.md, CLAUDE.md and .github/copilot-instructions.md.

The workflow requires a documented primary text and corroborating sources, independently checked Sanskrit/IAST/translation and metre, honest pitch provenance, a synchronized score, separate preset storage, and regression checks. See the [data and evidence contract](.agents/skills/compose-chant/references/data-contract.md). New or modified editions require an updated [evidence record](quality/chant-evidence.json); the original four editions are grandfathered only for unchanged structural regression, not certified as authentic.

Run the checks with Node.js (no npm installation):

```sh
node scripts/check-chants.cjs
```

GitHub Actions runs the **Chant quality** job on pushes and pull requests. Prefer pull requests with passing checks. Repository owners may make this check mandatory in Settings → Rules → Rulesets (or branch protection), requiring pull requests and the Chant quality status check for main. CI alone does not prevent direct pushes or block merging unless a protection rule requires it. Keep the existing main/root Pages deployment unchanged. The automated tests check structure and application logic, not scholarly accuracy or actual audio fidelity; manual source and listening reviews remain essential.

## Audio stability and Ananda listening references

The synthesis engine now uses additional master headroom, gentler dynamics compression, a soft output ceiling, a 128-active-partial limit, explicit end/stop cleanup, smoother noise/drone envelopes, and hidden-tab lyric queue drainage. The quality gate exercises 10,000 simulated audio-clock pulses plus source cleanup; it is not an actual PCM or phone listening test. Extremely dense settings may reach the voice budget and omit new partials instead of growing without bound. The original Śiva chant catalog and its loop patterns are unchanged.

The new **Ceremonial** density option adds bherī and kāhala phrase accents, vīṇā, mṛdaṅga and ghaṇṭā to the Vedic practice grid. It is an original accompaniment, not an Ananda transcription; the unaccompanied Vedic default is retained. Select Ceremonial in the rhythm workshop, and turn the guide off if singing a different melody.

Ananda's own pages identify the recordings used for their Sunday purification ceremony, and publish their liturgical wording. The Gāyatrī includes the vyāhṛtis and Om; the Mahāmṛtyuñjaya page includes Om and Svāhā. These are separate performance references, not changes to the embedded Ṛgvedic editions.

- [Gayatri Mantra Arati — Swami Kriyananda](https://www.ananda.org/video/gayatri-mantra-arati/)
- [Mahamrityunjaya Mantra Arati — Swami Kriyananda](https://www.ananda.org/video/mahamrityunjaya-mantra-arati/)
- [Ananda Sangha Publications — both recordings and official sample links](https://anandasanghapublications.com/products/gayatri-mantra-mahamrityunjaya)

No external audio is embedded. Access to the linked MP3 samples for acoustic analysis was unavailable during this update; no measured melody, timing or transcription is claimed. A separately labeled Ananda performance edition requires accessible source audio or a score, source-aligned timing and pitch, manual listening review, and confirmation of rights before publishing. See Compose Chant.

## Quality and security audit

See the [2026-12-02 audit report](docs/quality-security-audit.md) for source findings, remediations, Chromium offline audio measurements and remaining production acceptance checks. Run `node scripts/check-security.cjs` and `node scripts/check-chants.cjs` before merging. After intentionally editing inline script or catalog content, run `node scripts/check-security.cjs --write` to regenerate the locked SHA-256 policy, then run both checks. All runtime synthesis remains local. No new runtime dependencies were introduced. Hosted CI and device-level acceptance require separate confirmation.
