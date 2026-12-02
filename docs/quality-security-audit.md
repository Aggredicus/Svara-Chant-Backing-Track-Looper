# Quality and security audit — 2026-12-02

Scope: the current root player, embedded chant catalog, Compose Chant validator, evidence manifest, repository instructions, and quality workflow. This is a source-level engineering audit with deterministic tests and isolated browser audio rendering, not a third-party penetration test, Sanskrit reciter certification, repository-history secret scan, or production deployment certification.

## Findings and remediation

| Finding | Severity | Disposition |
| --- | --- | --- |
| No restrictive browser resource policy | Medium | Added hash-locked script and JSON policy, default deny, no network/media/font/frame/worker loads, no form submissions, no referrer; retained inline CSS needed for standalone UI. |
| Security policy could become stale after editing script or catalog | High reliability | Added dependency-free native SHA-256 verification and explicit regeneration command in CI. |
| Preset validation did not validate all options/version or isolate array references | Medium | Strict schema/ranges/edition checks, clone arrays, bound storage/import size, retain version-1 Shiva migration. |
| Asynchronous imports could apply after switching chants | Medium | Generation and edition checks invalidate stale results. |
| Audio previews/start failures could race with Stop or switching | Medium | Playback generation checks, throttled previews, stale error rejection. |
| Repeated drone toggles could leave fading nodes alive | Medium | Bound fading set and disconnect on end/stop. |
| Browser stalls could schedule events in the past and grow UI queue | Medium | Reschedule late pulses safely, bound queue and drain hidden-tab events. |
| Wake-lock requests could resolve after Stop or overwrite a newer lock | Low | Generation tracking and one in-flight request; stale locks released. |
| Repeated live tempo changes used the previous nominal interval | Medium | Preserve phase using the actual remaining pulse interval; new regression check. |
| All non-Shiva catalog entries treated as Vedic | Medium correctness | Explicit current Vedic IDs; new editions must update routing and pass classification tests. |
| Keyboard shortcuts could interfere with links or repeated key events | Low | Ignore repeats, modifier combinations and interactive targets. |
| Unsafe outbound reference schemes | Medium preventive | Link renderer rejects unsafe schemes/characters; CI requires HTTPS catalog references without credentials. Links use noopener/noreferrer. |

No third-party runtime JS, backend, microphone/camera access, external audio, or user-account requirements were observed. No credentials were found in the inspected application files. Browser storage contains practice preferences rather than secret or health data. Because GitHub Pages project sites may share an origin, storage is not a confidential vault; never store tokens or sensitive information. This was not a complete Git history or GitHub account/organization security inspection.

## Actual checks

- Existing chant catalog bytes unchanged (all four editions). Compose Chant structural/evidence checks, negative fixtures, simulated UI/transport and persistence passed in a JavaScript test harness.
- Expanded malformed-preset, wrong-edition, version, option-range, aliasing, unsafe URL and repeated tempo tests passed.
- Existing 10,000-pulse synthetic audio lifecycle and cleanup test passed.
- Static resource/sink checks passed; CSP hashes were computed in a JavaScript SHA-256 implementation (known-vector self-check). The repository security gate uses Node's native crypto for independent verification on the next CI run.
- Isolated Chromium OfflineAudioContext renders of the current synthesis functions and matching output graph: all five instruments plus pitch guide activated on every test pulse at full individual levels. Deterministic noise seed, 48 kHz mono; no drone, real-time UI scheduler, physical output or phone involved. Rendered samples measured directly, not inferred from the limiter curve.

| BPM | Active seconds | Master | Peak dBFS | Samples at or above full scale | Non-finite samples | Peak tracked partials | Early/late RMS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 72 | 30 | 70% | -9.60 | 0 | 0 | 56 | 0.02749 / 0.02757 |
| 160 | 45 | 100% | -6.66 | 0 | 0 | 96 | 0.05431 / 0.05431 |
| 40 | 30 | 100% | -10.08 | 0 | 0 | 48 | 0.03131 / 0.03113 |

105 active seconds total, plus render tails. No clipping or significant RMS drift was measured in these stress scenarios. This is evidence for the audio graph, not proof that device speakers, Bluetooth, the browser's real-time scheduler, or long-duration phone playback will behave identically. The 128-partial limit may omit notes in sufficiently dense custom arrangements rather than allow unbounded growth.

## Reproducible gates

```sh
node scripts/check-security.cjs
node scripts/check-chants.cjs
```

After an intentional, reviewed change to inline script or chant data:

```sh
node scripts/check-security.cjs --write
node scripts/check-security.cjs
node scripts/check-chants.cjs
```

Do not loosen the policy to repair a hash mismatch. No external runtime dependencies were added. GitHub Actions checkout is pinned to a commit and has read-only contents permission.

## Outstanding release checks

1. Confirm hosted GitHub Actions passes and Pages serves the new revision; these were not independently confirmed during this audit.
2. Confirm full app initialization under the new CSP on desktop Chrome/Firefox and Android/iOS browsers; test file:// offline use, preset import/export and source links. Static checks do not replace this.
3. On a physical phone, loop each chant for at least 15–30 minutes, including maximum mixer levels, tempo changes, background/resume, fast Stop/Play and drone toggles. Verify no audible clipping, clicks, stalled sound, accumulating memory, or Bluetooth/speaker-specific artifacts. Check mobile layout, keyboard, contrast and screen-reader behavior.
4. Enforce the Chant quality check in branch rulesets and review changes to tests and security policy. Repository settings cannot be changed through the available connector.
5. GitHub Pages meta CSP cannot enforce frame-ancestors; if clickjacking protection or custom Permissions-Policy is required, use hosting with configurable response headers. Keep HTTPS enabled.
6. Independently audit Git history/other files, secrets, repository collaborators and account security if a full organizational security assurance is required.
7. Existing chant source records are legacy structural baselines, not newly certified. The actual Ananda melodies remain untranscribed and rights/recording review is still required.

Audit outcome: code-level hardening and isolated audio graph validation completed; live deployment and device-level release acceptance remain open.
