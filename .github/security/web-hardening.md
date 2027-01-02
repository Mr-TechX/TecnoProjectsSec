# TPS web hardening

## Changes and compatibility

| Finding | Phase 2 change |
| --- | --- |
| TPS-001 | Replaced the broad HTTPS scheme sources and malformed host fragments in the Content Security Policy with explicit origins. Externalized the Academy form and map scripts. Kept inline styles for existing markup and component-generated styling, and kept the configured 3CX hosts. |
| TPS-002 | Moved Academy and Blog to one local copy of jQuery 3.8.0 and removed the superseded 3.3.1 and 1.12.0 files. The 3.x critical-fix line avoids a major compatibility change to existing plugins during this phase. |
| TPS-004 | Added SRI and anonymous CORS to the versioned Font Awesome stylesheet on the landing page. The jQuery and EmailJS files are served locally with their upstream licenses. Existing Font Awesome SRI entries remain in use. Google Fonts serves different stylesheet content depending on the user agent, so its stylesheets remain origin-restricted without a single fixed SRI hash. |
| TPS-005 | Converted the Academy footer contact controls into real forms and used one local EmailJS 5.0.3 browser SDK. The shared submit handler preserves the existing public integration identifiers and field names, blocks duplicate submission while a request is pending, and shows translated feedback without displaying provider error details. The landing page contact form remains a separate integration. |
| TPS-007 | Reviewed the existing wildcard CORS response on public static resources. It is absent from the tracked header configuration. The change preserves the current CORS response until its source and consumers are confirmed. |

The shared Academy script now initializes Isotope only on pages with the course grid. The Blog loads its existing custom navigation script and no longer requests a missing Bootstrap JavaScript file. The Leaflet map uses the [OpenStreetMap tile origin](https://operations.osmfoundation.org/policies/tiles/) and retains its attribution.

jQuery, EmailJS, Lightbox, Owl Carousel, FlexSlider, Isotope, and Leaflet were checked against [OSV](https://google.github.io/osv.dev/post-v1-querybatch/) using their identified npm versions. The query returned no advisories for those exact versions. The vendored RateYo file has no verified release identifier. Its Academy pages were exercised during the browser checks.

## Validation and release boundary

- Served the candidate CSP as Report-Only on a loopback test server and repeated browser checks with enforcement. The browser checks covered the landing page, Academy, Blog, 404 pages, language selection, and responsive navigation.
- Tested carousel and gallery initialization, Academy course filtering, and the map and YouTube frame setup. Map tiles and video frame responses were simulated during browser automation. One Google Fonts request failed with a browser network-change error. The browser reported no CSP violations from the site during the test cases.
- Intercepted all EmailJS requests during browser tests. Verified the footer payload and success path, the dedicated form payload and failure path, and suppression of duplicate submissions while pending. Real mail delivery and the provider-side domain allowlist remain unverified.
- Retire.js returned exit code zero for a copy of the active site after replacing both jQuery files. The historical ignored directory was outside the scan.

Use a Vercel Preview from the Phase 2 branch to inspect the candidate HTTP headers and run the compatibility checks before requesting a production release. Review any unexpected CSP events against the specific resource origin before changing the allowlist. Confirm the EmailJS dashboard authorizes only the intended origins and review the templates with the provider account owner before testing delivery with explicit approval.

## DNS and rollback

The Academy and Blog subdomains resolve to Vercel. Root requests are rewritten internally to each section's index, keeping the subdomain root visible in the browser. Legacy home URLs on the public domains redirect to the corresponding subdomain root. Each home document resolves its relative links and assets from its section directory. Interior pages and static assets keep their existing paths. Requests to Vercel Preview hosts are outside the host-specific rules.

The ordered routing configuration evaluates the two host-specific root rewrites before the filesystem lookup. This gives each section homepage precedence over the site's shared root `index.html`. Security headers and legacy redirects are carried forward from the previous configuration.

Before a production merge, confirm the EmailJS authorized-origin settings cover the Academy subdomain. Browser language preferences are stored per origin, so a first visit to a subdomain may use the browser's language until the visitor selects a preference there.

Hostinger remains the registrar and Vercel remains the DNS and hosting provider. For TPS-003, identify the real mail senders and their DKIM alignment before proposing SPF and DMARC. For TPS-006, confirm the available DNSSEC options with the authoritative DNS provider before considering a separate change. Leave MX, TXT, DS, nameservers, and domain assignments untouched during web validation.

If the Preview shows a regression, suspend promotion and correct the specific change on the Phase 2 branch. After a separately approved production release, use the prior known-good Vercel deployment as the immediate rollback option and a reviewed revert to restore matching source and configuration.
