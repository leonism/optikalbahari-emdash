# Production dependency security audit

**Audit date:** 2026-12-26  
**Scope:** `npm audit --omit=dev` against the Stage 5/6 branch lockfile.  
**Result:** 13 affected production dependency packages, comprising 7 high and 6 moderate advisories; 0 critical.

## Findings

| Severity | Affected package(s) | Dependency path / issue | Remediation status |
|---|---|---|---|
| High | `domutils@3.2.2`, `htmlparser2@8.0.2`, `css-select@6.0.0` | Resource-exhaustion and algorithmic-complexity advisories for deeply nested/wide HTML and DOM trees. The vulnerable `domutils` 3.x line has no patched 3.x release; the upstream fix is in 4.1.0+. | No compatible automatic fix reported by npm. Requires a tested parser/selector dependency upgrade or upstream EmDash patch. |
| High | `parse5@7.3.0`, `@emdash-cms/gutenberg-to-portable-text@1.8.0` | Crafted low-surrogate pairs can trigger an uncaught exception and terminate the parsing process. | Patched in `parse5@8.1.1`; EmDash 1.8.0 currently constrains the converter to parse5 7.x. |
| High | `emdash@1.8.0`, `@emdash-cms/cloudflare@1.8.0` | Inherited high-severity parser/DOM dependency advisories from EmDash's pinned dependencies. | No compatible automatic fix reported by npm. |
| Moderate | `css-what@7.0.0`, `css-select@6.0.0`, `svgo@4.1.0`, `astro@7.5.2`, `@astrojs/cloudflare@15.0.0` | CSS selector parsing/serialization and selector-scope handling; the dependency chain also affects SVG optimization. | `css-what@8.1.0` fixes the listed css-what advisories. A compatible css-select/SVGO upgrade or tested override is required. |
| Moderate | `@astrojs/node@9.5.5` | Astro dependency advisory. | npm reports a fix at `@astrojs/node@10.0.1`, a major-version upgrade that needs local-adapter regression tests. |
| Moderate | `@emdash-cms/auth@1.8.0` | Inherited advisory in the current EmDash dependency tree. | No compatible automatic fix reported by npm. |

## Relevant advisories

- [domutils GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf), high-severity CPU exhaustion in DOM subset processing.
- [domutils GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr), high-severity nested feed-item resource exhaustion.
- [parse5 GHSA-wp8c-jm64-5g84](https://github.com/advisories/GHSA-wp8c-jm64-5g84), high-severity parser crash, fixed in 8.1.1.
- [css-what GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4), moderate selector scope-escape issue, fixed in 8.1.0.
- [css-what GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942), moderate deeply nested selector parser stack exhaustion, fixed in 8.1.0.
- [css-what GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff), moderate deeply nested selector serialization stack exhaustion, fixed in 8.1.0.

## Risk assessment

The reported high findings are primarily denial-of-service issues in HTML parsing and DOM traversal. The relevant application paths include authenticated editorial content conversion, media-usage extraction, and content import. The selector/SVGO findings affect dependency paths used for SVG optimization. The audit does not establish remote code execution or data disclosure, but the findings are still security issues and must not be silently ignored.

The public-facing site primarily serves already-stored content. The immediate exposure is therefore lower than an application that parses arbitrary anonymous-user HTML on every request, but authenticated editor/import inputs still require size and nesting limits.

## Required remediation before production promotion

1. Check for an upstream EmDash patch release that updates the pinned parser and selector dependencies.
2. If no upstream patch exists, test a dedicated dependency-remediation branch using controlled npm overrides for the parser/selector chain. Do not force major transitive upgrades into the migration branch without compatibility tests.
3. Run the full typecheck, unit/integration tests, Cloudflare Worker builds, content import tests, and preview smoke/parity audit against the overridden dependency tree.
4. Add explicit maximum input size and nesting/depth limits to HTML/content ingestion paths where supported.
5. Re-run `npm audit --omit=dev` and retain the resulting report. Production promotion remains gated until the high findings are remediated or a documented, explicit risk acceptance is approved.

These findings do not prevent continuing isolated staging work. They are a production-readiness gate, not a reason to abandon the migration.
