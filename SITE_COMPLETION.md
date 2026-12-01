# RankLanka — AI Site Completion Brief

Goal: Make the existing RankLanka site useful, complete, responsive, truthful, and production-ready without new paid services.

Priority order:
1. Audit actual routes and identify truly incomplete pages, broken links, empty states, and placeholder/simulated features. Never mistake omitted/truncated excerpts for missing functionality.
2. Improve the YouTube creator index: clear sorting and filtering, category navigation, empty/error states, metadata, freshness timestamps, and correct handling of hidden subscriber counts. Use real official YouTube API data only; label estimates and incomplete coverage.
3. Make creator profile pages genuinely helpful: accurate metrics, category, official channel link, share controls, accessible markup, and transparent data-source notes.
4. Complete the Insights/blog and methodology sections using evergreen, verifiable explanatory content. Do not fabricate news, rankings, growth statistics, traffic figures, reviews, or historical charts.
5. Improve mobile usability, Sinhala/Tamil/English coverage, navigation, footer, accessible controls, performance, SEO, sitemap and structured data when supported.
6. Submission and public forms require secure validation, spam prevention, moderation, and clear success/error messaging. Do not expose Supabase or API secrets.
7. Keep illustrative/demo website rankings visibly labeled; never present them as verified facts. Do not index thin or fake rankings.

AI working protocol:
- Compare each task against the FULL relevant source file before claiming something is missing.
- Implement only small, independently reviewable changes. Build/test before a pull request.
- Do not use additional paid APIs. Respect YouTube quota, hosting constraints, and public API limitations.
- Do not overwrite manually curated data, disable security, or auto-merge/deploy unreviewed AI code.
- If the existing AI workflow can only create suggestions, produce exact file-level implementation steps with acceptance criteria and explicitly say implementation is pending.
- Prioritize useful user-facing improvements over cosmetic tweaks or repeated status reports.
