# TPS repository hardening

## Scope

Phase 1 adds GitHub repository checks on `security/hardening` from baseline commit `9dfb076`. Hostinger remains the domain registrar and Vercel remains the authoritative DNS and hosting provider. The website files and `vercel.json` are outside this change. Deployments, GitHub settings, DNS, and domain records require separate authorization.

| Control | Configuration | Behavior |
| --- | --- | --- |
| Dependabot | [dependabot.yml](../dependabot.yml) | Proposes weekly updates to GitHub Actions and the isolated npm scanner dependencies. Vendored website libraries are covered by Retire.js. |
| Gitleaks | [security.yml](../workflows/security.yml) | Checks Git history with redacted output. It verifies the SHA-256 of the pinned release archive before running and fails the job on a finding or scanner error. |
| Retire.js | [security.yml](../workflows/security.yml) and [package-lock.json](package-lock.json) | Scans JavaScript files, including vendored libraries. Findings produce a warning during Phase 1 so the known baseline stays visible. Other exit codes fail the job. The scanner version and npm transitive dependencies are locked. |
| CodeQL | [codeql.yml](../workflows/codeql.yml) | Analyzes JavaScript and TypeScript without building the website. Only the analysis job can write security results. |

The workflows run on pull requests targeting `main`, pushes to `main`, and manual dispatch once GitHub registers them. The jobs use read-only repository access, full commit SHAs for actions, and checkout without persisted credentials. The scanner dependencies are installed with npm lifecycle scripts disabled. The Retire.js advisory database stays current independently of the pinned scanner version.

## Validation

- `actionlint 1.7.12` passed both workflow definitions locally.
- Gitleaks `8.30.1` scanned the two commits in the local history and exited successfully with zero findings.
- Retire.js `6.1.3` ran against a clean export of the baseline. It returned exit code `13` and reported jQuery `3.3.1` in Academy and `1.12.0` in Blog. These are open findings under TPS-002.
- The lockfile installed successfully with `npm ci --ignore-scripts`. All six locked packages resolve through the public npm registry and have SHA-512 integrity entries.
- The public landing page, Academy, and Blog returned HTTPS 200. This is an availability check. Browser interactions and delivery integrations require separate validation.

GitHub-hosted runs, CodeQL result upload, and Dependabot pull requests are pending publication of the branch or default-branch configuration, as applicable. The public repository listed no existing workflows when checked. Verify CodeQL enrollment in GitHub before merging and keep one setup if default CodeQL is already enabled.

## Rollout and rollback

1. After approval to publish the branch, open a pull request against `main` and review the first GitHub Actions results. Check that Vercel treats the branch as a Preview and that any production deployment remains separately authorized.
2. Recommend protecting `main` with pull request review and restrictions on force pushes and branch deletion. Once check names and behavior are confirmed, require the checks that are ready to gate merges. Review CodeQL alerts in GitHub and make Retire.js findings blocking after the known baseline has been remediated and reviewed.
3. Before publication, the Phase 1 additions can be withdrawn from the local branch. After a merge, use a reviewed revert pull request to remove the workflow, Dependabot, and scanner files together. Any separately approved GitHub rules must be reviewed alongside the revert so they continue to reference checks that run.

## Open items

TPS-001 through TPS-007 remain open. Phase 2 owns CSP, dependency updates, EmailJS, and CORS. SPF, DMARC, and DNSSEC recommendations require validation against the actual mail and DNS setup. The cause of the RAV block remains unverified. Record the detection event and exact resource in the investigation before drawing a conclusion.
