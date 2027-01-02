# SEO & Content Intelligence

**Optikal Bahari · EmDash plugin · Version 1.0.0**

SEO & Content Intelligence is the research, content-audit and planning workspace. It decides what to improve or create. AI Editorial owns writing configuration, the approved execution queue, generation schedule and unpublished draft creation.

## Where to find it

1. Sign in to EmDash.
2. Open **Content Strategy → SEO & Content Intelligence**.
3. Choose **Existing Content** or **New Content**.

## Existing Content

Existing Content has two responsive sub-tabs.

### Content inventory

- Includes published posts and pages only. Reviews and unpublished drafts are excluded.
- Loads up to 200 posts and 200 pages per request from EmDash.
- Displays posts and pages in separate lists, 10 records per page for each collection.
- Search matches the content title and slug.
- Category and tag filters are populated from the content's taxonomy fields.
- Editors can select individual records, select all filtered records, or analyse the full available inventory.
- Filters and pagination are client-side over the returned inventory sample.

### Analysis progress

Bulk analysis processes records in bounded batches of 20. The progress bar reports completed records against the selected total and the current batch while it runs. A failed batch or record does not stop the remaining analysis. At the end, successful results and per-record failures are saved to plugin KV.

### Analysis results

The Analysis results sub-tab shows the most recent saved analysis for each content ID. Each result includes the editorial score, individual checks, and recommended improvements. Refresh results to load saved reports after reopening the workspace.

The score is a deterministic editorial heuristic, not a Google ranking prediction, traffic forecast or AI-search visibility measurement. Analysis is read-only. It never rewrites or publishes content.

## New Content

New Content turns research into a reviewable opportunity and then a structured content brief.

### Research inputs

| Source | How it is used |
|---|---|
| Existing website content | Published posts and pages are compared with candidate topics to identify close matches and apparent content gaps. |
| Free web research | **Research web & discover** runs up to five configured keyword/topic queries through DuckDuckGo's free HTML search results. Up to five source links are retained per proposal. |
| Google Search Console | Query metrics can be pasted from a Search Console export using one consistent reporting period. The current plugin does not have a live Google Search Console API connection. Manually entered values are labelled as editor-supplied evidence. |
| AI topic suggestions | Uses the existing AI Editorial Workers AI model to propose topics, keywords, search intent and reader questions. Results are saved as editable seed topics and then scored against the published-content sample. |

Free web search is a discovery aid. It does not provide search volume, keyword difficulty, ranking probability, competitor traffic or proof that a source is authoritative. Review every source before relying on it. The provider may throttle, change markup or return no usable results; retry later if a search fails.

### Configure topic strategy

| Setting | Purpose |
|---|---|
| Business focus | Products, services, expertise, geography and business priorities. |
| Target audience | The reader the content should help. |
| Topic categories | Editorial subject areas to prioritise. |
| Focus keywords | Search phrases to use as topic candidates. |
| Seed topics | Editor-defined article title, primary keyword and optional category, one per line. |
| Search Console query evidence | Optional editor-supplied query metrics: query, clicks, impressions, CTR percent and average position. |
| Excluded topics | Subjects or phrases that discovery must not propose. |
| Approval policy | Manual review or configurable automatic approval of opportunities. |
| Minimum opportunity score | Filters out lower-scoring candidates. |
| Maximum proposals | Limits proposals returned by a discovery run. |

Seed topic format:

```text
Cara memilih frame kacamata untuk wajah bulat | frame kacamata wajah bulat | Frame dan kenyamanan
```

Search Console evidence format:

```text
frame kacamata wanita | 24 | 1300 | 1.85 | 8.4
```

Use metrics from one consistent reporting period. The plugin does not infer missing values or label manual input as a live connection.

### Discover opportunities

**Discover topic opportunities** uses configured seed topics and focus keywords.

**Research web & discover** additionally runs free web searches for up to five distinct configured queries, then uses returned result titles as additional topic candidates. Sources are attached to matching proposals.

For each candidate, the plugin compares business relevance, the available published-content sample and any matching editor-supplied Search Console evidence. It records a rationale and closest existing-content matches. Scores are explainable editorial prioritisation signals, not a forecast of traffic or rankings.

### Approve opportunities and create briefs

The workflow deliberately has two approval gates:

1. Review the opportunity, its existing-content matches and its research sources.
2. Select **Approve opportunity & create brief**. A structured brief is generated and saved as a draft for review. This action does not add the topic to AI Editorial.
3. Review the objective, audience, search intent, angle, outline, FAQ ideas, internal-link suggestions, sources and editorial guardrails.
4. Select **Approve brief & send to AI Editorial** to transfer the approved brief into the execution queue.

The brief is a planning artifact. It is not a finished article and does not publish content. AI Editorial receives the approved brief, source URLs, keywords and rationale as execution context, then applies its own writing configuration, research settings, quality controls and generation schedule. Generated articles remain unpublished drafts for editorial review.

### AI Editorial ownership

SEO & Content Intelligence owns topic research, opportunity scoring, proposal review and content briefs.

AI Editorial owns:
- The approved execution queue and execution order.
- Writing defaults, article length and research configuration.
- Generation schedule and free-tier usage safeguards.
- Article generation, quality checks and unpublished EmDash drafts.

## Data and safety

- Strategy, proposals, saved analysis results and briefs use the existing EmDash plugin KV interface.
- Content inventory and analysis are read-only.
- No new Worker, binding, token, database, paid search API or external service is provisioned.
- Free web research calls DuckDuckGo's public HTML search endpoint from the existing Worker.
- Search Console metrics are manually supplied unless a separately configured live integration becomes available.
- Opportunity approval alone does not queue a topic. The content brief must be approved as a separate step.
- No content is published automatically.

## Current limitations

- Inventory and content-gap analysis use at most the first 200 posts and first 200 pages returned by EmDash.
- Inventory search, category/tag filtering and pagination operate over that returned sample.
- Free web search is subject to provider availability and markup changes.
- Search Console data is not fetched live by this plugin. Paste an export to add query evidence.
- AI topic suggestions are model-generated ideas, but candidate scoring remains a transparent lexical/business-fit heuristic, not an AI ranking forecast or keyword difficulty calculation.
- Brief outlines and FAQ ideas are structured planning suggestions. Editors must verify claims and source quality.
- The system excludes reviews and unpublished drafts from the inventory.

## Recommended workflow

1. Confirm business focus, audience, categories, exclusions and seed topics.
2. Review the content inventory and analyse selected or all available published content.
3. Run topic discovery or free web research.
4. Review opportunity rationale, source links and existing-content overlap.
5. Approve promising opportunities and inspect their briefs.
6. Approve briefs individually for AI Editorial.
7. Check the AI Editorial queue, writing settings and schedule.
8. Generate unpublished drafts and verify facts, sources, quality and metadata before publishing.
