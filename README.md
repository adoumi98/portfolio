# Aboubakr Doumi — Portfolio

Bilingual (EN/FR) personal site for a Cloud & AI Infrastructure Engineer.
A static Next.js site, currently hosted on Vercel. An AWS target (private S3 bucket behind CloudFront) is ready in
Terraform, checked on every push and deployable by GitHub Actions over OIDC (no stored AWS keys).

## Stack

| Layer | Choice |
|---|---|
| Site | Next.js 16 (App Router, static export), TypeScript, Tailwind CSS 4, Framer Motion, Lucide |
| Fonts | IBM Plex Sans / Plex Mono, Instrument Serif (self-hosted by `next/font`) |
| Hosting | S3 (private, versioned, encrypted) + CloudFront (OAC, HTTP/3, security headers) |
| Optional domain | ACM certificate (us-east-1); DNS at the registrar (OVH, site on `www`) or in Route 53 (site on the apex) |
| CI/CD | GitHub Actions: lint, build, `terraform validate`, deploy with an OIDC-assumed least-privilege role |

## Structure

```
src/
  app/
    (root)/            "/" → picks /en/ or /fr/ from the browser language
    [locale]/          the page, one static build per language (metadata, hreflang, JSON-LD)
    sitemap.ts, robots.ts, icon.svg
  components/          one file per section + Header, Reveal (motion), ArchitectureFlow
  content/             en.ts / fr.ts: ALL the text of the site, typed by types.ts
  lib/site.ts          name, email, links, site URL
infra/                 Terraform: storage.tf, cdn.tf, domain.tf, github_oidc.tf
.github/workflows/     deploy.yml
```

To change any wording, edit `src/content/en.ts` and `src/content/fr.ts`. TypeScript fails the build if one language is missing a field.

## Run locally

Requires Node.js 22.12 or later (`nvm use` reads `.nvmrc`).

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in ./out
npx serve out        # preview the production build
```

## Deploy to Vercel (current hosting)

1. Import the repository in Vercel (framework preset: Next.js). The static export in `out/` is served as is;
   security headers come from `vercel.json`.
2. **Settings → Environment Variables**: `NEXT_PUBLIC_SITE_URL` = the production URL (e.g. `https://<project>.vercel.app`),
   used for canonical URLs, hreflang, the sitemap and Open Graph. Redeploy after setting it.
3. **Daily news refresh**: Settings → Git → Deploy Hooks → create a hook on `main`, then add its URL to the GitHub
   repository as the secret `VERCEL_DEPLOY_HOOK`. The `refresh-vercel` job calls it every morning (and on manual runs).

## Deploy to AWS

### 1. Create the infrastructure (once)

Requires Terraform ≥ 1.9 and AWS credentials with admin rights on the target account.

```bash
cd infra
cp terraform.tfvars.example terraform.tfvars   # set region, optional domain (see below)
terraform init
terraform apply
```

Outputs: `site_url`, `bucket_name`, `cloudfront_distribution_id`, `deploy_role_arn`, `aws_region`.

If your account already has the GitHub OIDC provider, set `create_github_oidc_provider = false`.

#### Custom domain with the DNS at the registrar (OVH)

The cheapest setup: the domain and its DNS stay at OVH, no Route 53 hosted zone. A registrar cannot point
the apex (`example.fr`) at CloudFront, so the site is served on `www.example.fr` and OVH redirects the apex to it.

1. In `terraform.tfvars`, set `domain_name = "example.fr"` (leave `dns_provider` at its default, `external`).
2. Request the HTTPS certificate alone, and read the validation record it needs:

   ```bash
   terraform apply -target=aws_acm_certificate.site
   terraform output acm_validation_records
   ```

3. In the OVH Control Panel → **Web Cloud → Domain names → example.fr → DNS zone → Add an entry → CNAME**:
   sub-domain = the `name` above without the trailing `.example.fr.`, target = the `record` value (keep its final dot).
4. Create everything else. The apply waits until ACM sees that record (usually a few minutes, up to 2 h):

   ```bash
   terraform apply
   terraform output dns_records
   ```

5. Back in the OVH DNS zone, add the records listed by `dns_records`:
   - **CNAME** `www` → the CloudFront domain (e.g. `d1234abcd.cloudfront.net.`);
   - **Redirection** (OVH: *Web Cloud → Domain names → example.fr → Redirection*), permanent visible 301 of
     `example.fr` to `https://www.example.fr`. If OVH added an A record on the apex for its default page, the
     redirection wizard replaces it.

`site_url` then reads `https://www.example.fr`. Note: OVH's redirection answers over plain HTTP, so type the
apex without `https://`, or share the `www` address. With `dns_provider = "route53"` and a `hosted_zone_id`,
Terraform creates all the records itself and serves the apex directly instead.

### 2. Configure GitHub

Push this project to `github.com/adoumi98/portfolio` (the trust policy only accepts that repository on `main`),
then in **Settings → Secrets and variables → Actions → Variables** add:

| Variable | Value |
|---|---|
| `AWS_ROLE_ARN` | `deploy_role_arn` output |
| `AWS_REGION` | `aws_region` output |
| `S3_BUCKET` | `bucket_name` output |
| `CLOUDFRONT_DISTRIBUTION_ID` | `cloudfront_distribution_id` output |
| `SITE_URL` | `site_url` output (used for canonical URLs, sitemap, Open Graph) |

Create an environment named `production` (Settings → Environments) to optionally require approval before deploys.

### 3. Deploy

Every push to `main` runs lint, build and `terraform validate`, then syncs `out/` to S3
(fingerprinted assets cached for a year, HTML always revalidated) and invalidates CloudFront.
Pull requests run the checks only.

## Quality checks done

- Lint and type check clean; `npm audit` reports 0 vulnerabilities
- axe-core: 0 violations on `/en/` and `/fr/`, light and dark themes
- Responsive at 375 px, 800 px and 1440 px; no horizontal overflow; mobile menu closes on Escape and locks scrolling
- `prefers-reduced-motion` disables every animation
- Canonical, hreflang (en/fr/x-default), Open Graph, JSON-LD `Person`, sitemap and robots

## Logos

Tool logos in `public/logos/` come from [Devicon](https://devicon.dev) (MIT), [Simple Icons](https://simpleicons.org) (CC0) and [SVG Logos](https://github.com/gilbarbara/logos) (CC0: AWS services, Zabbix, Claude Code). Concepts without a brand logo use [Lucide](https://lucide.dev) icons. The AWS Certified Solutions Architect – Associate badge (`public/badges/aws-saa.png`) is the image Credly issued with the certification. Organisation logos in `public/orgs/`: Google (SVG Logos, CC0); Capgemini and Université Grenoble Alpes (Wikimedia Commons, public domain; UGA rasterised to PNG); CESI ("Cesi RVB.jpg", Wikimedia Commons, CC BY-SA 4.0, cropped). The list lives in `src/content/tools.ts`, the label → icon mapping in `src/components/ToolIcon.tsx`. Trademarks belong to their owners.

## IT news

`scripts/fetch-news.mjs` runs before every build (`npm run news` to run it alone) and writes `src/content/news.json`
from public RSS feeds: AWS, Azure, HashiCorp, Kubernetes, CNCF, Le Monde Informatique, LeMagIT, ZDNet France,
CERT-FR, The Hacker News, BleepingComputer. Only titles, links, source names and dates are kept; each card links to
the original article. A failing feed is skipped, and the committed `news.json` is the fallback. The deploy workflow
rebuilds the site every day at 06:00 UTC so the headlines stay fresh.

## Content sources

Every statement on the site comes from the public LinkedIn profile (headline, About, experience, education,
certifications) or was confirmed by Aboubakr. Capgemini work is described without client names or internal details.
