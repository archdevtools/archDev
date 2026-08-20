---
title: "GitLab"
description: "Git hosting with built-in CI/CD, container registry, and security scanning in one platform."
url: "https://gitlab.com"
github: "https://github.com/gitlabhq/gitlabhq"
license: "MIT (Core) / Proprietary (EE features)"
tags: ["git", "ci-cd", "devsecops"]
categories: ["CI/CD & Deployment", "Development Tools"]
selfHosted: true
openSource: true
pricing: "Free (self-hosted Community Edition). Paid tiers from $19/user/month."
alternatives: ["github", "woodpecker-ci"]
---

GitLab bundles source control, CI/CD pipelines, a container registry, and security scanning into one product, which is the appeal for teams that want fewer integration points to maintain.

## Key features

- CI/CD pipelines defined in .gitlab-ci.yml
- Built-in container and package registries
- Merge request approvals and code owners
- Self-hosted or SaaS, same feature core

## Self-hosted vs. cloud

Self-hosted Community Edition is genuinely free and full-featured for CI/CD. GitLab.com SaaS trades operational overhead for per-seat pricing on paid tiers.

## Quick start

```bash
# .gitlab-ci.yml
build:
  script:
    - echo "Building..."
```

## Alternatives

GitHub has the larger ecosystem; Woodpecker CI is a much lighter self-hosted CI-only option if you don't need the whole platform.
