# Deployment (GitHub Pages)
1. GitHub website > New repository > name `quotes-generator` > Public > leave README unticked > Create.
2. GitHub Desktop > File > Clone repository > pick it > Clone.
3. Windows File Explorer > open the cloned folder > View > Show > Hidden items (so `.github` is visible). Extract the ZIP here so `site`, `docs` and `.github` sit directly inside.
4. GitHub Desktop > summary box: `Add Quotes Generator` > Commit to main > Push origin.
5. GitHub website > repository > Settings > Pages > Source > **GitHub Actions**.
6. Actions tab > open the latest run. Green tick = live at `https://babatundeawo.github.io/quotes-generator/`. If it ran before step 5, click Re-run all jobs.
7. Update later: edit `site/quotes.js`, commit, push. It redeploys in about a minute.
Roll back: Actions tab > an older green run > Re-run all jobs; or revert the commit in GitHub Desktop (History > right-click > Revert).
