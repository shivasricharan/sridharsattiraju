# Deployment and rollback

## Phase 1: temporary preview (current)
One Netlify project, `*.netlify.app` address only. `SITE_INDEXING` stays `false`, so search engines are asked not to index it.

```bash
npx netlify-cli login
npx netlify-cli deploy --build --prod
```

"--prod" here means the project's main `netlify.app` address. It does not connect any domain.

## Phase 2: launch
Only after the owner says **"Connect the custom domain and publish."**

1. Confirm the pull request is the approved version and the compliance checklist is complete.
2. Merge into `main` and confirm the build succeeds.
3. In netlify.toml set `SITE_INDEXING = "true"`; set `SITE_URL=https://sridharsattiraju.com` in Netlify.
4. Netlify > Domain management > add `sridharsattiraju.com`; follow the DNS instructions shown.
5. Verify the HTTPS certificate, redirects, form and sitemap.

`seriousmoneymatters.com` is not part of this launch.

## Rollback
- Netlify > Deploys > choose the last good deploy > **Publish deploy**. This is immediate.
- Then revert the cause in Git with `git revert <commit>` through a pull request.
- Environment variable changes need a new deploy to take effect.
