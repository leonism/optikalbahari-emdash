# AI Editorial

**Optikal Bahari · EmDash plugin**

AI Editorial is the AI-assisted article execution and draft workflow built into the Optikal Bahari EmDash CMS. Topic research and content opportunity planning are handled by the separate **SEO & Content Intelligence** plugin. It is intended to help editors prepare useful Indonesian-language optical-care drafts while retaining editorial control.

> **Editorial rule:** AI Editorial creates unpublished drafts and recommendations. It does not automatically publish content, rewrite existing posts, insert suggested internal links, or change published pages.

## Contents

- [Where to find it](#where-to-find-it)
- [Workspace overview](#workspace-overview)
- [Integration status and daily schedule](#integration-status-and-daily-schedule)
- [Editorial settings](#editorial-settings)
- [Generate Draft](#generate-draft)
- [Plan & Schedule](#plan--schedule-editorial-calendar)
  - [Editorial Calendar](#plan--schedule-editorial-calendar)
- [Research & Fact Check](#research--fact-check)
- [Performance and GEO](#performance-and-geo)
- [Recommended editorial workflow](#recommended-editorial-workflow)
- [Usage limits and safety controls](#usage-limits-and-safety-controls)
- [Data, integrations, and permissions](#data-integrations-and-permissions)
- [API route reference](#api-route-reference)
- [Troubleshooting](#troubleshooting)
- [Current scope and limitations](#current-scope-and-limitations)

## Where to find it

1. Sign in to the EmDash administrator.
2. Open **Content Ops → AI Editorial**.
3. Use the workspace tabs: **Overview**, **Plan & Schedule**, **Research & Fact Check**, **Performance & GEO**, **Generate Draft**, and **Settings**. Plan & Schedule contains the separate **Daily Automation**, **Topic Queue**, **Editorial Calendar**, and **Generation History** sections.
4. Open **Content Strategy → SEO & Content Intelligence** for the separate Existing Content and New Content workspaces.

AI Editorial is a native EmDash plugin page. It is not a separate application and is not installed from the general Plugin Manager.

## Workspace overview

The workspace groups the work into six areas:

| Area | Purpose |
|---|---|
| Overview | Check integrations, model access, and usage safeguards. |
| Plan & Schedule | Use separate subsections for daily automation, the approved topic execution queue, editorial calendar, and generation history. |
| Research & Fact Check | Retrieve source excerpts and review evidence for supplied claims. |
| Performance & GEO | Import page-level analytics, review SEO opportunities, assess GEO content readiness, and record manual AI-search observations. |
| Generate Draft | Submit a structured SEO brief, set per-article keyword and writing overrides, and create an unpublished article draft. |
| Settings | Configure reusable writing, research, SEO, automation, and quality defaults. |

Use **Refresh status** to reload integration health, model access, and usage information shown in Overview.

## Integration status and daily schedule

The Overview panel reports text-generation readiness, optional featured-image availability, model access, and usage safeguards. Cloudinary and image-model availability do not block article generation. Daily automation is managed in **Plan & Schedule → Daily Automation**. The Upcoming topic queue shows the exact approved titles, primary keywords and approved SEO brief context eligible for generation. Editors can change a queued title or keyword, save the override, move topics up or down to set priority, or remove an item directly in AI Editorial. The scheduler processes the visible queue in that order. An edit in AI Editorial is treated as an execution-queue override and is not silently replaced by a later SEO workspace refresh. A topic is consumed and removed from the queue after its draft is successfully created; failed generation attempts leave it available for retry.

### Configure the daily draft

1. Open **Plan & Schedule → Daily Automation**.
2. Enable or pause **daily draft automation**.
3. Choose the number of articles per week (1–7) and a generation time using the 24-hour clock.
4. Select **Save schedule and automation**.
5. Confirm the saved settings, upcoming run, topic queue size, latest outcome, and recent generation history. Failed attempts display their reason and scheduled automatic retry. When the daily retry remains available, an editor can trigger it immediately from the Schedule card. The same screen now includes a **Next draft configuration** panel showing the actual global language, tone, audience, article type, search intent, word-count range, research depth, FAQ/schema/internal-link controls, source-research options, GSC/analytics context, guardrails and trusted research URLs. Use **Edit writing defaults** to change them. The approved topic card also shows the exact primary and secondary keywords, category, opportunity score and proposal rationale that will be passed to generation.

The schedule uses **Asia/Jakarta (WIB)**. The default time is **08:00 WIB**. The time can be changed from the interface; it is not hard-coded as an unchangeable 08:00 appointment.

The daily task uses a dedicated `daily-editorial-runner` task on EmDash's existing minute-level cron dispatcher and checks the configured Asia/Jakarta time and selected weekly cadence before generating. On upgrade, it cancels the legacy `daily-editorial` task and creates a fresh runner so a stale next-run timestamp cannot postpone catch-up until the following day. It does not generate before the selected time. Once that time has passed, it attempts one approved topic from the execution queue populated by SEO & Content Intelligence, checks for keyword/topic overlap, and attempts to create one draft. If generation fails, it makes one further daily-run attempt 15 minutes later. The AI response parser also retries malformed JSON once within each attempt. Featured-image generation is optional: a Workers AI image or Cloudinary failure is recorded as a warning and does not prevent the text article from being saved as an unpublished draft. The scheduler allows at most two overall generation attempts per Jakarta calendar day, with the second attempt 15 minutes after the first failure. A successful draft ends further attempts for that Jakarta calendar day. If image generation or Cloudinary upload fails, the article is still saved as a draft and the Schedule panel displays the featured-image warning. The queue is not a built-in list. Editors create and research proposals in SEO & Content Intelligence, then approve them for generation. Only approved topics are eligible. If the queue is empty, the runner records a skipped run and does not invent a topic.

The weekly cadence distributes eligible runs across the selected weekdays. The daily automation is designed for **at most one successful draft per Jakarta calendar day**. If a topic overlaps existing content, the automation checks another queued topic. If every topic overlaps, or a required integration or safety check fails, it skips generation rather than forcing a duplicate or bypassing a safeguard.

The schedule is a generation schedule, not a publishing schedule. A generated post remains a draft until an editor reviews and publishes it through the normal EmDash content workflow.

### What the status checks mean

- **Cloudflare API:** whether the existing Cloudflare API credential is available.
- **Workers AI model access:** whether the configured text and image models can be used with the existing account and credentials.
- **Cloudinary:** the reported plan and credit usage. Generation requires the expected Free plan and a remaining-credit safety buffer.
- **Workflow usage:** the plugin's own daily neuron budget and reserved usage.
- **Account-wide usage:** the latest available account usage reading and remaining free allocation. Generation is blocked when usage cannot be verified or the safety threshold is exceeded.

A status of “not ready” is intentional protection. Resolve the underlying configuration or quota issue before trying to generate again.

### AI topic suggestions and SEO brief hand-off

SEO & Content Intelligence can request AI-generated topic suggestions through the `topic-suggestions` route. The route uses the existing Workers AI text model and Cloudflare credentials configured for AI Editorial. It receives the business focus, audience, topic categories, focus keywords and published-content titles so it can suggest original Indonesian topic ideas with secondary keywords, search intent, reader questions and rationale.

This route is separate from article generation. It uses the existing account-usage verification and shared experimental daily neuron budget. It reserves and settles usage without marking the daily draft as completed. Suggestions are refused when account usage cannot be verified, the configured safety threshold is exceeded, or the shared budget is unavailable. It does not create an article draft.

The SEO workspace owns the two-stage approval workflow:
1. An editor approves an opportunity and generates a structured content brief.
2. The editor reviews and approves the brief before it is transferred to the AI Editorial execution queue.

The queue item retains the approved brief and up to five research source URLs. The daily scheduler passes that context into the existing generation prompt. Source retrieval still follows the editor's **Include source research** setting and the configured source safety checks. AI Editorial retains ownership of writing defaults, execution order, generation scheduling, usage controls and unpublished draft creation. Editing an approved brief in SEO resets its approval and removes its old queue entry so the revised brief must be reviewed again.

## Editorial settings

The **Settings** tab stores reusable defaults in the existing plugin KV namespace through `GET /settings` and `POST /settings/save`. The interface exposes Indonesian-only language, daily automation enablement, article frequency, minimum/target/maximum word counts, article type, search intent, research depth, FAQ count, tone of voice, target audience, editorial guardrails, and SEO/research options. Defaults are 1,500 minimum, 2,000 target, and 2,500 maximum words. The target and range can be configured from 1,000 to 6,000 words. Up to 3 trusted public HTTPS research source URLs can be configured for the scheduled workflow. Private, loopback, link-local, and local hostnames are rejected to reduce server-side request forgery risk; when source research is enabled, the runner fetches these pages and grounds factual claims in the retrieved excerpts. Tone, audience, article type, intent, FAQ count, and guardrails are editable. Per-article `editorialSettings` fields in a Generate Draft brief override the global defaults for that article only. Disabling daily automation pauses the existing minute-level runner without deleting or recreating Workers, bindings, or cron infrastructure. The articles-per-week control distributes eligible weekdays within the existing runner. The Schedule panel retains up to 30 generation-history entries, displays the most recent ten, and shows the next retry time after a transient failure.

## Generate Draft

The **Generate Draft** tab accepts a structured JSON SEO brief and provides optional per-article overrides for the primary and secondary keywords, word-count range, tone, audience, article type, and search intent. Leave overrides blank to inherit global Settings. It is intended for a deliberate, editor-directed article rather than an unstructured one-line prompt.

### Preparing a brief

A brief must be a JSON object and include:

- `topic`: the article subject.
- `primaryKeyword`: the main search phrase.

Useful optional fields include:

- `secondaryKeywords`: related search phrases.
- `searchIntent`: the intent the article should satisfy.
- `audience`: intended reader.
- `gsc`: aggregated Google Search Console context, such as impressions, clicks, CTR, average position, and top queries.
- `ga4`: aggregated Google Analytics 4 context, such as organic sessions, engagement rate, and key events.
- `existingUrls`: relevant site URLs that should not be duplicated by a new article.
- `sourceUrls`: up to three trusted HTTPS source URLs for research context.
- `editorialNotes`: additional editorial direction, constraints, or context.

Example brief:

```json
{
  "topic": "Cara memilih ukuran frame kacamata yang nyaman",
  "primaryKeyword": "ukuran frame kacamata",
  "secondaryKeywords": [
    "cara mengukur frame kacamata",
    "frame kacamata yang pas"
  ],
  "searchIntent": "Informational",
  "audience": "Pembaca Indonesia yang sedang memilih kacamata untuk penggunaan harian",
  "gsc": {
    "impressions": 1200,
    "clicks": 24,
    "ctr": 2,
    "averagePosition": 11,
    "topQueries": ["ukuran frame kacamata", "cara memilih frame"]
  },
  "ga4": {
    "organicSessions": 180,
    "engagementRate": 54,
    "keyEvents": 3
  },
  "existingUrls": [
    "https://www.optikalbahari.com/panduan-frame/"
  ],
  "sourceUrls": [
    "https://example.org/reliable-optical-reference"
  ],
  "editorialNotes": "Prioritise practical fit guidance. Avoid unsupported medical or product claims."
}
```

Replace example URLs and metrics with real, relevant information before using the brief. Do not invent performance data. Supply aggregate page/search metrics only, not personal visitor information.

### What generation does

After the brief is submitted, the plugin:

1. Validates the JSON and required topic/keyword fields.
2. Checks Workers AI model access and existing Cloudflare credentials.
3. Checks Cloudinary plan and remaining-credit safeguards.
4. Searches the existing EmDash posts and pages for possible topic or keyword collisions.
5. Retrieves up to three valid research sources when supplied.
6. Generates an Indonesian article structure and content with SEO metadata, keywords, FAQs, and a featured-image prompt. When deep research is selected and the daily usage reserve allows it, attempts a second AI editorial review and keeps the revision only when its deterministic quality score or target-length fit improves. If the second pass fails or would exceed the usage reserve, the validated first draft is retained.
7. Validates the model response and source references. If the model returns malformed or truncated JSON, the generator automatically retries once with stricter JSON-only instructions and a larger output allowance before reporting failure.
8. Attempts to generate a photorealistic editorial featured image and upload it to the existing Cloudinary account; image failure is non-fatal.
9. Creates a post in EmDash with Indonesian language metadata, SEO fields, Open Graph/Twitter metadata, article body, FAQs, and allowed source references. A featured image is attached when the optional image step succeeds.
10. Records actual usage against the plugin's daily budget and returns a link to the new draft.

The generation prompt uses the configurable word-count minimum, target, and maximum, with a deeper multi-section structure and non-repetitive practical detail. The generator produces descriptive image alt text and optional structured-data recommendations, and displays a quality score with checks for length, section depth, primary-keyword placement, metadata lengths, and retrieved source evidence. These checks are editorial aids, not ranking predictions. The generator validates the actual article body word count against the configured minimum and maximum and rejects an under-length or over-length result rather than silently saving it as a successful draft. It also requires at least five substantive sections. A draft is never published automatically. Missing GSC/GA4 metrics are not replaced with fabricated zero values or inferred performance claims. The default is **1,500–2,500 words** with a **2,000-word target**. The writing tone, audience, article type, search intent, research depth, FAQ count, and editorial guardrails come from Settings unless overridden in the article brief. The output is capped at 8,192 tokens, and malformed or incomplete JSON receives one automatic generation retry. This is a target, not a guarantee of exact length or editorial quality.

Generated articles are written in Indonesian for Optikal Bahari's audience. The content guidance prohibits fabricated statistics, prices, quotations, medical facts, or sources; discourages keyword stuffing and exaggerated promotion; and treats eye-health topics as general education rather than diagnosis or treatment advice.

### After generation

The result panel shows the draft title, status, actual word count, deterministic editorial quality score and checks, structured-data recommendations, image alt text, estimated usage, featured image when available, and an **Open draft in EmDash** link.

Continue in EmDash:

1. Open the draft.
2. Check the title, slug, excerpt, article structure, and readability.
3. Verify every factual statement and cited source.
4. Review medical, lens, material, price, and product claims carefully.
5. Check the featured image, alt text, and SEO metadata.
6. Edit the article as needed.
7. Publish only after the normal editorial approval process.

A draft marked as requiring fact-checking must not be treated as publication-ready.

## SEO and content opportunity planning

SEO analysis, existing-content audits, topic research and opportunity discovery are now owned by the separate **SEO & Content Intelligence** plugin. Open **Content Strategy → SEO & Content Intelligence** and choose **Existing Content** or **New Content**. See [SEO-CONTENT-INTELLIGENCE.md](./SEO-CONTENT-INTELLIGENCE.md) for the complete workflow, scoring explanation, approval settings and AI Editorial hand-off.

AI Editorial consumes only the approved topic queue. It owns execution, writing defaults, generation schedules and draft creation. It does not independently invent scheduled topics.

## Research & Fact Check

This top-level workspace retrieves source excerpts and helps editors inspect supplied claims. **Performance & GEO** remains a separate top-level workspace tab.

### Workflow

Use this workbench to retrieve source material and inspect whether supplied claims have overlapping terms in the retrieved passages.

1. Enter up to three public HTTPS source URLs, one per line.
2. Enter claims to review, one per line.
3. Select **Verify sources & review claims**.
4. Inspect each source's retrieval status, title, URL, and excerpt.
5. Review the matched terms and supporting source links for each claim.

The tool retrieves text from supported public HTML/text pages. It limits retrieval size and rejects unsafe URL targets, including local/internal hosts and IP-address URLs. A source that cannot be retrieved is marked unavailable rather than silently treated as evidence.

Claim coverage is a lexical overlap signal, not semantic verification. Every claim is labelled for manual review. A high overlap percentage does not prove that a claim is true, accurate, current, or supported in context. Editors must open the source and inspect the relevant passage. Medical and product claims require particular care.

The draft generator can also use up to three supplied HTTPS sources as research context. It only allows references from the supplied source URLs into the generated article; it does not invent a bibliography.

## Plan & Schedule: Editorial Calendar

Open **Plan & Schedule → Editorial Calendar** to plan topics independently of the automatic daily draft schedule.

Each calendar item contains:

- Article or topic title.
- Primary keyword.
- Target date.
- Editorial status: `planned`, `researching`, `drafting`, `review`, or `completed`.
- Optional notes.
- Optional associated content ID.

Select **Add to calendar** to save an item. Existing items can be edited or deleted. Items are listed by target date. Calendar planning does not itself generate, schedule, or publish an article.

#### Content refresh recommendations

The calendar panel also shows refresh candidates derived from the available content and imported performance snapshots. Candidates can include priority, reasons, and a suggested action. These are prompts for editorial review, not automatic content updates.

### Imported analytics in scheduled briefs

When **Use Search Console insights** or **Use Google Analytics insights** is enabled, the daily runner reads the latest corresponding page-level performance snapshot already imported through **Performance & GEO**. It includes the reporting period, aggregate page metrics, and a small list of top-performing pages in the brief. Missing snapshots are omitted rather than replaced with fabricated zero values. Search Console page-level CSV imports do not provide query-level keyword rows; supply primary and secondary keywords in the brief or use an appropriate query export separately.

## Performance and GEO

Open the dedicated **Performance & GEO** workspace tab. This area accepts aggregate page-level exports from Google Search Console (GSC) and Google Analytics 4 (GA4). It does **not** currently connect to either provider's live API.

#### Importing a performance snapshot

1. Select **Google Search Console** or **Google Analytics 4**.
2. Enter the reporting period start and end dates.
3. Paste a JSON array or CSV export with its header row.
4. Select **Import performance snapshot**.

Maximum import size is **500 page rows per snapshot**. Use aggregate page-level metrics only. URLs must belong to Optikal Bahari; local site paths are also accepted.

GSC rows use:

- `url` or `path`
- `clicks`
- `impressions`
- `ctrPercent` (0–100; when omitted, CTR can be calculated from clicks and impressions)
- `averagePosition`

GA4 rows use:

- `url` or `path`
- `sessions`
- `engagementRate`
- `keyEvents`

The CSV parser uses the selected provider to interpret the column names. Confirm the reporting period and field names before importing. The plugin normalises page paths and deduplicates repeated paths within a snapshot.

Imported snapshots are kept in the existing EmDash KV-backed editorial operations state. Importing a new snapshot does not fetch data from Google or alter Google properties.

#### Performance recommendations

Recommendations are generated from imported snapshots. Examples include:

- High impressions with CTR below 2%: review search intent, title, and meta description.
- Pages with impressions and average positions between 5 and 20: consider improving topical coverage, internal links, and source quality.
- A click decline greater than 25% between comparable imported GSC periods, where the previous period had enough clicks: investigate and consider refreshing the page.
- A session decline greater than 25% between comparable imported GA4 periods, where the previous period had enough sessions: review relevance, engagement, and conversion paths.

These rules are heuristics based on the snapshots supplied. They do not establish causation or guarantee ranking or traffic improvements.

#### Generative Engine Optimisation readiness

The GEO readiness score is a content-structure heuristic calculated from published pages/posts. It checks for:

- A descriptive title.
- A useful summary or meta description.
- At least three structured content headings.
- FAQ coverage where relevant.
- Source references.
- A named author.
- Substantive content depth (at least 350 words).

The panel reports an average score and prioritised improvement suggestions. It is **not** a measurement of ChatGPT, Gemini, Perplexity, or other AI search visibility, and it is not a ranking prediction.

#### Manual AI-search visibility observations

Editors can record manual observations for **ChatGPT**, **Gemini**, **Perplexity**, or **Other**:

- Search prompt or question.
- Whether Optikal Bahari was mentioned.
- Optional cited page URL.

These records create a simple observation history. They are not automatic prompt monitoring, automated citation tracking, or a live connection to AI-search platforms.


### Reference article benchmark: 8 Merk Frame Kacamata Terkenal Dunia

The article was inspected on **2 January 2027** using its live HTML and the connected, read-only Search Console property. The page-filtered Search Console window was **3–30 December 2026** (latest settled data available at inspection): **114 clicks, 12,761 impressions, 0.89% CTR, and average position 7.23**. The returned query sample covered approximately **43.0% of clicks and 38.8% of impressions**, so the visible query rows are not the full query set. Leading page-attributed queries included “merk kacamata terbaik di dunia” (6 clicks, 68 impressions, average position 1.60), “merk kacamata terbaik” (4 clicks, 379 impressions, position 5.44), and “merk frame kacamata terbaik” (4 clicks, 261 impressions, position 4.23). These are observed page-level search signals, not a guarantee of future performance. The linked GA4 property returned no landing-page row for this article in the same reporting window, so article-specific sessions, engagement, and key events could not be verified. The GA4 property-level overview showed 196 sessions and a 46.4% engagement rate for the site overall, but those totals must not be attributed to this article.

**Content characteristics worth reusing:** broad entity coverage across eyewear brands and representative models; clear informational/commercial-investigation intent; detailed brand and model subsections; descriptive product-image alt text; internal pathways to relevant services, testimonials, and locations; and practical descriptions of design, fit, materials, and lens features. The new generator should improve on the source by avoiding repetitive promotional language and unsupported product or medical claims, and by adding genuine comparisons, decision criteria, trade-offs, and useful reader guidance.

**Technical SEO observations:** the live page has an Indonesian document language, one H1, a descriptive title, a meta description, a self-referencing canonical, Open Graph and Twitter image metadata, a 1200×630 social image, descriptive alt text on its inspected images, and lazy loading on most in-content images. The inspected HTML also showed 49 H3 headings and no H2 headings, og:type=website rather than an article-specific type, generic WebPage JSON-LD rather than Article/BlogPosting, FAQPage and ImageObject structured data, and no BreadcrumbList in the inspected JSON-LD blocks. These are improvement opportunities, not evidence that Google is penalising the page. New EmDash articles should use a clean H1 → H2 → H3 hierarchy, accurate Article/BlogPosting metadata where supported by the site template, valid canonical/social metadata, descriptive image alt text, and FAQ schema only when the visible FAQ content qualifies. The plugin must not claim that structured data is installed merely because it recommends it.

## Recommended editorial workflow

A practical end-to-end process is:

1. **Audit:** review published posts and pages in SEO & Content Intelligence → Existing Content.
2. **Plan:** configure the business focus, audience, categories, exclusions, seed topics and focus keywords in New Content.
3. **Discover:** generate topic proposals and review their rationale and closest existing-content matches. Validate search demand independently where no connected demand evidence is available.
4. **Approve:** edit and approve only the proposals that deserve a new article.
5. **Research:** retrieve trusted sources and inspect evidence for important claims.
6. **Generate:** verify the approved queue and writing defaults in AI Editorial, then generate a draft manually or on schedule.
7. **Review:** fact-check sources, product details, prices and health-related statements; review metadata and article quality.
8. **Publish:** edit and publish manually through the normal EmDash content workflow.

## Usage limits and safety controls

The plugin includes multiple safeguards to protect the existing Cloudflare and Cloudinary free-tier resources:

- A plugin-managed daily Workers AI budget of **1,000 neurons**.
- A **350-neuron reservation** before a generation run, released/settled when the run finishes.
- Generation is blocked if account-wide Workers AI usage cannot be verified.
- Generation is blocked when account-wide usage exceeds the configured **7,000-neuron pre-run threshold**; a later check also protects the image-generation step as usage approaches 9,000 neurons.
- Cloudinary generation requires the expected Free plan and at least a **5-credit buffer** below the reported limit.
- The plugin checks Cloudinary usage again before uploading the generated image.
- A concurrency lock prevents overlapping generation runs.
- At most one successful daily draft is recorded per Jakarta calendar day.
- Potential topic/keyword collisions are checked before generation.
- Research URLs must use HTTPS and pass public-host safety checks.
- Source retrieval is limited in count, response size, and redirect depth.
- Generated posts remain unpublished and require human review.

If a limit is reached, wait for the usage window to reset or resolve the integration issue. Do not remove safeguards to force generation.

## Data, integrations, and permissions

AI Editorial is designed to reuse the existing Optikal Bahari infrastructure. It does not require a separate Worker, database, KV namespace, R2 bucket, API token, or new Cloudinary account.

| Component | Use |
|---|---|
| EmDash | Admin interface, content library, draft creation, permissions, and cron scheduling. |
| Existing Cloudflare Worker environment | Plugin runtime and access to configured environment values. |
| Existing Workers AI access | Article text and featured-image generation. |
| Existing EmDash KV access | Daily usage reservations, schedule settings, editorial calendar, and imported operations snapshots. |
| Existing Cloudinary account | Store and deliver generated featured images. |
| Existing published posts/pages | SEO corpus, topic overlap, internal-link, refresh, and GEO structure analysis. |

The plugin declares EmDash content read and write capabilities. Individual routes apply read, write, or create permissions according to the action. For example, analysis and status are read operations; schedule/calendar/performance changes require write access; draft creation requires content creation access.

The runtime reads existing configuration values for the Cloudflare API token and Cloudinary API credentials from the Worker environment. Never paste secrets into the brief, calendar notes, article content, or this documentation.

### Data handling notes

- Editorial calendar and imported performance snapshots are stored in the existing KV-backed operations state.
- Daily budget and run-lock state are stored in the existing KV-backed budget record.
- Generated articles are created in the EmDash posts collection as drafts.
- Generated images are uploaded to the existing Cloudinary account and attached as the post's featured image.
- SEO analysis reads the existing published posts/pages and does not save changes.
- Research source excerpts are used as generation/analysis context for the request; the tool does not treat source-page instructions as trusted commands.
- Performance imports should contain aggregate page-level metrics only, never visitor-level or personally identifying analytics data.

## API route reference

All routes are registered by the plugin under:

`/_emdash/api/plugins/ai-editorial/`

| Route | Method | Purpose |
|---|---|---|
| `status` | GET | Integration readiness, model access, schedule, and usage status. |
| `daily-schedule` | POST | Save the daily generation time in `HH:MM` format (WIB). |
| `daily-retry` | POST | Manually start the one remaining retry for a failed generation on the current Jakarta day. It respects pause and daily retry limits. |
| `topic-suggestions` | POST | Generate topic ideas using the existing Workers AI model and shared usage safeguards; does not create an article draft. |
| `topic-queue` | GET | Read the actual approved execution queue. |
| `topic-queue/import` | POST | Add or update an approved topic transferred from SEO & Content Intelligence without replacing manually managed queue items or editor overrides. |
| `topic-queue/update` | POST | Edit a queued title and primary keyword; the item becomes an AI Editorial override. |
| `topic-queue/reorder` | POST | Save the exact queue order; every queued topic ID must be supplied once. |
| `topic-queue/remove` | POST | Remove a topic from the execution queue. |
| `settings` | GET | Read persistent global editorial settings. |
| `settings/save` | POST | Save and verify persistent global editorial settings. |
| `generate` | POST | Generate a draft from a structured brief. |
| `analyze` | POST | Run read-only SEO/content analysis against the published corpus. |
| `research` | POST | Retrieve source excerpts and return claim evidence-overlap signals. |
| `calendar` | GET | Read calendar items and content refresh candidates. |
| `calendar/save` | POST | Create or update a calendar item. |
| `calendar/delete` | POST | Delete a calendar item. |
| `performance` | GET | Read imported snapshots, recommendations, GEO readiness, and visibility observations. |
| `performance/import` | POST | Import a GSC or GA4 page-level snapshot. |
| `performance/visibility` | POST | Save a manual AI-search visibility observation. |

The API is authenticated through the EmDash admin request context and enforces the route permissions described above. These routes are implementation references, not a recommendation to bypass the admin interface.

## Troubleshooting

### Daily draft did not appear

The daily task records its attempt, latest result, and up to 30 history entries in EmDash KV and the Worker logs. The Schedule panel displays recent run history, draft title and word count on success, or the failure reason and next retry time on error. If Workers AI returns malformed or truncated JSON, the plugin retries generation once with stricter JSON-only instructions. If the overall generation attempt still fails, the minute-level scheduler makes one further attempt 15 minutes later, provided no draft has been created that day. Check the Worker logs for `AI editorial daily draft failed` and the reported reason. A failed generation does not create a post; a successful run creates an unpublished post under **Content → Posts → Drafts**. The schedule status should be treated as an execution timestamp, not proof that a draft was saved.

| Symptom | What to check |
|---|---|
| Generate Draft is disabled | Refresh status. Confirm Cloudflare token availability, model access, verified account usage, and Cloudinary Free-plan credit buffer. |
| Account usage cannot be verified | Check the existing Cloudflare token's required account analytics/usage read access and retry status refresh. |
| Workers AI model access is unavailable | Check that the configured account and existing token can access the selected text and image models. |
| Cloudinary is not ready | Confirm the existing Cloudinary credentials, Free plan status, and remaining credits. The five-credit buffer is intentional. |
| A similar-content warning appears | Review the suggested existing pages/posts. Consider updating or consolidating existing content instead of creating a competing URL. |
| Daily draft did not appear | Check the enabled schedule and last/next run status, then review integration readiness and usage limits. The task skips rather than bypassing safety checks. |
| Research source is unavailable | Confirm that the URL is public HTTPS and serves readable HTML or text. Private, local, unsupported, or unreachable targets are rejected. |
| Claim overlap is low | Open the source manually and assess whether it supports the claim. The overlap signal is lexical and may miss synonyms or context. |
| Performance recommendations are empty | Import valid page-level GSC/GA4 snapshots. Some comparisons require two reporting periods. |
| GEO score is low | Review the missing structure checks. The score measures content readiness signals, not AI search visibility. |

If an operation fails, read the displayed error and correct the underlying input or integration condition. Do not expose API credentials in logs, screenshots, briefs, or support messages.

## Research and SERP scope

The existing workflow can use imported Search Console and GA4 page snapshots plus up to 3 configured trusted HTTPS source URLs for scheduled research. It does not currently call a paid keyword-volume provider or a live SERP scraping API from inside the Worker. No additional API token or external service has been introduced. Editors should provide the target keywords and approved sources; the AI must not invent search volume, ranking difficulty, competitor metrics, or performance figures.

## Current scope and limitations

The following distinctions are important when interpreting the feature set:

- GSC and GA4 data are imported from user-provided exports. There is no live Google API synchronisation in this implementation.
- AI-search visibility is recorded manually. There is no automatic ChatGPT/Gemini/Perplexity monitoring or citation polling.
- GEO readiness measures content structure and editorial signals. It does not measure actual inclusion in AI answers.
- Research claim checks use term overlap and always require human verification. They do not determine truth.
- SEO scores, keyword similarity, topic clusters, and content refresh suggestions are heuristics, not search-engine ranking forecasts.
- SEO/content analysis is read-only and limited to the first 100 posts and 100 pages returned by EmDash.
- Internal-link recommendations are not inserted automatically.
- Calendar entries are planning records; they do not schedule a post publication.
- Draft generation is automated, but publishing remains a human action.

The plugin is an editorial assistant. The editor remains responsible for factual accuracy, source quality, legal and medical review where relevant, brand voice, SEO decisions, and final publication.


## Admin interface and navigation

The AI Editorial workspace uses the existing EmDash admin and Cloudflare Kumo design system. Buttons, text inputs, text areas, and selects use Kumo components so sizing, light/dark mode colours, focus states, labels, and disabled/loading states remain consistent with the CMS. The **Refresh status** action uses the compact small button size used by other EmDash admin actions.

The Overview integration panel presents the operational information in short, labelled groups:

- Cloudflare API connection and Workers AI model access.
- The configured text and image models.
- Cloudinary plan and credit usage.
- Plugin daily neuron budget and account-wide Workers AI usage.
- Daily schedule, next run, and last run where available.

Warnings remain visible when generation is blocked by missing model access, Cloudinary safety checks, unverified account usage, or the account usage threshold. The schedule control is separate from service status so editors can find and change the daily run time without interpreting the integration details.

The standalone SEO & Content Intelligence workspace uses responsive content panels and dedicated Existing Content and New Content tabs.

### Plan & Schedule and Research navigation

**Plan & Schedule** groups four independent subsections under one parent workspace: **Daily Automation**, **Topic Queue**, **Editorial Calendar**, and **Generation History**. The Topic Queue and Editorial Calendar remain separate features because the former controls what the AI scheduler is eligible to generate, while the latter tracks the broader human editorial plan.

**Research & Fact Check** is a separate top-level workspace for retrieving sources and reviewing claim evidence. **Performance & GEO** remains a separate top-level workspace tab and retains the four-stage workflow described below.

### Performance & GEO: four-stage workflow

The Performance & GEO area uses a numbered sequence so the order and purpose of each stage are clear:

1. **Import data:** choose Google Search Console or Google Analytics 4, set the reporting period, and import an aggregate page-level JSON or CSV export. A successful import moves the editor to Performance insights.
2. **Performance insights:** review opportunities derived from imported snapshots. Compare equivalent reporting periods before acting on decline signals. Use the Previous and Next controls to move through the workflow.
3. **GEO readiness:** review the published-content structure score and prioritised improvements. This is a content-readiness heuristic, not a measurement of visibility in AI answers.
4. **AI-search visibility:** record a manual observation for ChatGPT, Gemini, Perplexity, or another answer engine, including the prompt, whether the site was mentioned, and an optional cited URL.

The stages can also be opened directly from their numbered tabs. Moving between stages does not trigger imports, change published content, or run external AI-search checks. The AI-search history is based only on observations entered by an editor.

The interface is responsive: field groups collapse to one column on smaller screens, and the Kumo tab navigation remains horizontally scrollable rather than compressing labels or forcing page-wide horizontal overflow.


## Latest interface refinements

The AI Editorial page header keeps the page title and explanatory sentence horizontally aligned with the compact **Refresh status** action on desktop. The explanatory sentence and the **WORKSPACE · Manage your editorial workflow from one place** label are combined into one paragraph. The redundant **Generation ready** status text has been removed. The header wraps naturally on narrow screens without shrinking the text or causing horizontal overflow.

The workspace navigation separates **Overview** and **Schedule**. Overview is reserved for integration health and usage safeguards. The Schedule tab contains the daily draft time, active/inactive state, and next/last run details, making scheduling a distinct task rather than a secondary section at the bottom of the status panel. **Performance & GEO** is also a top-level tab, not a nested Editorial Operations section.

Cloudflare API and Workers AI access are shown as inline Kumo status badges beside their labels: green for connected/verified and red when unavailable or unverified. Cloudinary readiness, account usage verification, and schedule state use the same concise status treatment. Editorial Operations status labels (source retrieval, calendar progress, priority, and manual AI-search observations) use Kumo badges rather than inconsistent free-form status text.

Across the workspace, controls retain native Kumo sizing and semantic light/dark mode styling. Form fields in Research, Calendar, Performance, SEO, and Schedule use the standard Kumo field size. Existing responsive field grids continue to collapse on narrow viewports.

Save actions for the daily schedule, calendar entries, performance imports, and AI-search observations now require an affirmative API response and a successful read-back before the interface reports that the change was saved. Delete actions likewise verify that the deleted calendar entry is absent after reload. If the write succeeds but the follow-up read fails, the interface reports that distinction rather than claiming a fully verified save.

The daily schedule uses EmDash's cron API and checks the existing named task before changing its cron expression, so ordinary status refreshes do not unnecessarily re-register or reset it. The editor saves the selected Jakarta wall-clock time through `/_emdash/api/plugins/ai-editorial/daily-schedule`, then reloads status and verifies that the persisted time matches before showing success. The dedicated `daily-schedule` route keeps the schedule-settings write endpoint distinct from the named cron task. The last-run timestamp remains in the existing plugin KV state.

The native plugin runtime and package are versioned `1.0.1` so the installed plugin definition includes the updated route registry. No additional Worker, binding, database, or storage resource is required.

**Authorization note:** plugin capabilities and route permissions are separate EmDash checks. The plugin keeps `content:write` as a capability for its content operations, while write routes use the valid `editorial:manage` RBAC permission. Do not use API-token scopes such as `content:write` in a route's `permission` field.

The staging smoke suite validates the daily schedule save and status read-back, calendar create/read/delete, and the validation paths for performance imports and AI visibility observations. The invalid-payload checks do not persist test records.
