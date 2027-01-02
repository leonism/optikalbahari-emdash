# SEO & Content Intelligence

**Optikal Bahari · EmDash plugin · Version 1.0.0**

SEO & Content Intelligence is the standalone research and content-planning workspace. It separates decisions about what to improve or create from AI Editorial's article-generation execution workflow.

- **Existing Content** is for auditing published posts and pages.
- **New Content** is for configuring topic strategy, discovering proposals, editing them and approving them for AI Editorial.

The plugin does not publish, rewrite or modify existing content. Reviews and unpublished drafts are excluded from its content inventory.

## Where to find it

1. Sign in to EmDash.
2. Open **Content Strategy → SEO & Content Intelligence**.
3. Choose **Existing Content** or **New Content**.

AI Editorial remains under **Content Ops → AI Editorial**. It owns the approved execution queue, writing defaults, generation schedule and unpublished draft creation.

## Existing Content

The inventory reads the EmDash `posts` and `pages` collections and includes published records only. It does not include reviews or unpublished drafts.

Choose **Analyse content** to run the read-only on-page and content-structure analysis against that record. The report includes a deterministic editorial score and checks for title and metadata, keyword placement, content depth, headings, image alt text and internal links, alongside content-library relationships where available.

The score is a heuristic for editorial review. It is not a Google ranking prediction, traffic forecast or AI-search visibility measurement. Recommendations do not automatically change the article. Editors make any changes in the normal EmDash editor.

## New Content

### Configure topic strategy

The strategy controls the inputs to discovery. The first-run configuration includes 30 editable evergreen starter topics migrated from the previous editorial plan. These are seed ideas only, not pre-approved articles. They are compared with published content and must pass the configured opportunity threshold before becoming proposals. Manual approval remains the default.\n\nThe strategy settings include:

| Setting | Purpose |
|---|---|
| Business focus | Describe the products, services, expertise, geography and business priorities that should guide topic selection. |
| Target audience | Define the reader the content should help. |
| Topic categories | Set the editorial subject areas to prioritise. |
| Focus keywords | Supply target search phrases to turn into candidate topics. |
| Search Console query evidence | Optionally paste query metrics from one consistent Search Console reporting period to add observed demand signals to matching proposals. |
| Seed topics | Supply editor-defined title, primary keyword and optional category, one per line. |
| Excluded topics | Prevent proposals containing specified restricted subjects or phrases. |
| Approval policy | Require manual approval or automatically approve proposals that pass the configured threshold. |
| Minimum opportunity score | Filter out low-scoring candidates. |
| Maximum proposals | Limit the number of proposals returned by a discovery run. |

Seed topic format:

```text
Cara memilih frame kacamata untuk wajah bulat | frame kacamata wajah bulat | Frame dan kenyamanan
```

Focus keywords and seed topics are editorial inputs, not evidence of search volume. Add only topics and phrases that are relevant to the business and audience.

Optional Search Console evidence can be pasted one row per line using this format:

```text
keyword | clicks | impressions | CTR percent | average position
frame kacamata wanita | 24 | 1300 | 1.85 | 8.4
```

Use metrics from one consistent reporting period. These values are supplied by the editor and are not fetched live by this plugin. Matching query metrics contribute a demand signal to the opportunity score and are displayed with the proposal. The plugin does not infer missing metrics or label this manual input as a live Search Console connection.

### Discover opportunities

Select **Discover topic opportunities**. The plugin:

1. Reads the saved strategy.
2. Reads the available published posts and pages from EmDash.
3. Builds candidates from configured seed topics and focus keywords.
4. Excludes candidates matching configured exclusions or existing proposals.
5. Compares candidate language with the published content sample.
6. Scores business-focus relevance and apparent content gap.
7. Returns a rationale and the closest existing-content matches.

The opportunity score is a transparent lexical heuristic. It is not a keyword difficulty metric, competitor analysis, search-volume estimate, ranking forecast or guarantee of demand. The current release does not fetch live keyword-volume data or connect directly to the Search Console API. Editors should validate demand and search intent using their preferred research sources before approval.

### Review, edit and approve

Each proposal includes:

- Suggested article title and primary keyword.
- Topic category and opportunity score.
- Explanation of business relevance and content gap.
- Closest matching published content.
- A clear notice when external demand evidence is not connected.

Editors can edit the title, primary keyword, category and secondary keyword cluster, then approve or reject a proposal. The approval policy is configurable:

- **Require editorial approval** is the default. Proposals remain proposed until an editor approves them.
- **Automatically approve** marks eligible proposals approved when discovery runs. This is an explicit opt-in setting.

Approved proposals are synchronised to AI Editorial's execution queue. Rejected or removed proposals are excluded from the next queue reconciliation. Queue approval does not publish content or immediately generate an article.

## AI Editorial hand-off

SEO & Content Intelligence owns topic research and strategy. AI Editorial owns execution.

The hand-off contains the proposal ID, topic title, primary keyword, category, opportunity score and rationale. AI Editorial combines an approved topic with its writing defaults, schedule, existing-content collision checks, available analytics context and configured research sources before generating an unpublished Indonesian draft.

Open **Content Ops → AI Editorial → Schedule** to inspect the actual approved queue, including the topic titles and primary keywords. If the queue is empty, scheduled generation records a skipped run instead of inventing a topic.

## Data and safety

- Strategy and proposal records are stored using the existing EmDash plugin KV interface.
- Content inventory is read-only and limited to posts and pages.
- No database schema, Worker, binding, token, external search service or new infrastructure is created.
- Existing content is never rewritten or published by this plugin.
- Manual approval is the default.
- Automatic approval can be enabled by an editor and can be turned off again in Topic Strategy.
- Search-demand evidence is labelled as unavailable unless it is actually connected and supplied.

## Current limitations

- Discovery currently uses configured seed topics and focus keywords. It does not autonomously crawl the public web or claim to retrieve live search volumes.
- Opportunity scores use business-focus relevance and lexical comparison with the available published-content sample.
- The inventory is limited to the first 200 posts and first 200 pages returned by EmDash for a request.
- The analysis is a heuristic and should be reviewed by an editor.
- Google Search Console metrics can be pasted manually as editor-supplied evidence. GA4 and competitor research are not currently integrated as live evidence.
- Automatic approval is a configurable workflow policy, not a guarantee that a proposal is factually correct or commercially appropriate.

## Recommended workflow

1. Configure the business focus, audience, categories, exclusions, keywords and seed topics.
2. Run discovery.
3. Review why each topic was proposed and check existing-content matches.
4. Validate actual search demand and source evidence independently.
5. Edit and approve the topics that deserve a new article.
6. Open AI Editorial and verify the approved queue and writing defaults.
7. Generate drafts on schedule or through the manual workflow.
8. Review facts, sources, quality and SEO metadata in EmDash before publishing.
