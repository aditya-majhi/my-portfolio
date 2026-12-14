# Digital twin knowledge base

These files are the canonical source for the public AI portfolio assistant. Add only information that is approved for public and resume-related discussion.

Recommended files:

```text
profile.md
resume.md
experience.md
education.md
skills.md
contact.md
projects/<project-slug>.md
```

Use optional frontmatter for structured metadata:

```yaml
---
title: FlagGuard
category: project
status: active
source_url: https://github.com/aditya-majhi/FlagGuard
---
```

Do not add private credentials, API keys, personal addresses, unpublished work, or unverified claims. These files will be chunked, embedded with Cloudflare BGE, and indexed in Supabase pgvector.
