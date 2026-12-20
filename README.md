# Josh Piluden

This Angular profile renders without a third-party API. Keep the experience list in `DashboardSection` in reverse chronological order. The first entry supplies the role and employer in the introduction.

Bayadak and Buyaek lead Selected work. Each title opens the live app, with a larger click target covering its illustration. Project notes link separately to jjosh.dev. The Bagiyo dialog loads the full screenshot on demand.

## Development

- Install with `npm ci` and run locally with `npm start`.
- Run `npm test -- --watch=false --browsers=ChromeHeadless` with Chrome installed.
- Build with `npm run build -- --configuration production --base-href=/my-ng-profile/`. GitHub Pages deploys on pushes to `master`.

Check both themes at 320px, tablet and desktop widths. Verify keyboard navigation, both destinations on each app, preview zoom and the copy email fallback. Print preview should include the app URLs, resource URLs and email address.
