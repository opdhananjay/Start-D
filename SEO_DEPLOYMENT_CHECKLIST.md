# Anjaya Systems SEO Deployment Checklist

## 1) Final Metadata Validation
- Confirm each page has a unique title and description:
  - `/`
  - `/about`
  - `/services`
  - `/contact`
- Confirm canonical URLs are absolute and correct.
- Confirm Open Graph and Twitter metadata show `https://anjayasystems.com/og-image.svg`.
- Confirm JSON-LD is visible in page source and passes Rich Results Test.

## 2) Technical Files
- `public/sitemap.xml` deployed and reachable at `https://anjayasystems.com/sitemap.xml`.
- `public/robots.txt` deployed and reachable at `https://anjayasystems.com/robots.txt`.
- `public/favicon.svg` and social image are served correctly.

## 3) Google Integrations

### Environment variables
Use these values in production:

```env
VITE_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_GTM_ID=GTM-XXXXXXX
VITE_GSC_VERIFICATION=your_search_console_verification_token
```

### Google Analytics 4 setup
1. Open Google Analytics and create/select your property.
2. Create a Web Data Stream for `anjayasystems.com`.
3. Copy the Measurement ID (`G-XXXXXXXXXX`).
4. Add it to `VITE_GA4_MEASUREMENT_ID`.
5. Deploy and verify events in GA4 Realtime.

### Google Tag Manager setup
1. Create/select GTM container for web.
2. Copy container ID (`GTM-XXXXXXX`).
3. Add it to `VITE_GTM_ID`.
4. Publish GTM container.
5. Verify GTM load in browser devtools network tab.

### Google Search Console setup
1. Open Google Search Console and add property `https://anjayasystems.com/`.
2. Choose HTML tag verification method.
3. Copy verification token value.
4. Set `VITE_GSC_VERIFICATION` with that token.
5. Deploy and click Verify in Search Console.
6. Submit `https://anjayasystems.com/sitemap.xml` in Sitemaps section.

## 4) Lighthouse and Core Web Vitals
- Run Lighthouse (Mobile + Desktop) on all main pages.
- Target SEO score: 90+.
- Target Performance score: 85+.
- Validate CWV in PageSpeed Insights:
  - LCP under 2.5s
  - INP under 200ms
  - CLS under 0.1

## 5) Content and On-Page SEO Recommendations

### Primary keyword clusters
- Custom Software Development
  - custom software development company
  - custom software solutions for business
  - bespoke software development services
- SaaS Development
  - SaaS product development company
  - SaaS MVP development services
  - scalable SaaS application development
- CRM Development
  - custom CRM development company
  - CRM and ERP software development
  - CRM automation solutions
- Business Automation
  - business process automation services
  - workflow automation software development
  - operations automation solutions
- Web Application Development
  - web application development company
  - custom web app development services
  - scalable web app development

### Content recommendations
- Add one detailed service page per core service for long-tail rankings.
- Publish case studies with measurable outcomes (time saved, cost reduced, revenue impact).
- Publish monthly blog posts targeting pain-point queries.
- Add FAQ schema to service pages as they expand.

## 6) Post-Deployment Checks
- Verify all internal links return 200.
- Verify canonical tags point to preferred URLs only.
- Verify no accidental `noindex` tags are live.
- Check search appearance preview using URL Inspection in Search Console.
