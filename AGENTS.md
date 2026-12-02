# Repository instructions

## Mandatory chant workflow

Before adding or modifying any chant, mantra, stotra, song, translation, transliteration, meter, accent, melody, rhythm, syllable timing or catalog entry, read and follow [Compose Chant](.agents/skills/compose-chant/SKILL.md). Use the skill even if an agent framework does not discover skills automatically. Read its data contract and complete source research and evidence before editing production content.

Run `node scripts/check-chants.cjs` before submitting any change; do not bypass the checker or grandfather new editions. Include the actual QA outcome and source limitations. A green test is not expert confirmation of sacred text or melody. Prefer PR review with the Chant quality check passing; do not claim a public deployment or device/audio test without verifying it.

Preserve the standalone root index.html and GitHub Pages main/root configuration. Keep unrelated chants and their saved settings intact. No secrets, external runtime dependencies or unlicensed audio.

## Browser security gate

Run `node scripts/check-security.cjs` for every change. After a reviewed edit to the embedded script or catalog, regenerate the exact CSP hashes with `node scripts/check-security.cjs --write`, then run both quality gates. Do not add unsafe script allowances, third-party runtime resources, secret storage or network/device APIs without explicit design review. Document actual browser/audio checks and unverified release checks. See [quality and security audit](docs/quality-security-audit.md).
