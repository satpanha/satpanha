# Mission Control — Legacy 3D Experience

The primary portfolio now lives at /. The interactive solar-system experience is retained as an optional experiment at /mission-control/, with its text-first alternative at /flat/.

## Scope

- Preserve the existing React Three Fiber scene and camera navigation.
- Keep English and Khmer language switching.
- Retain the accessible flat view and reduced-motion behavior.
- Link back to the primary portfolio from the 3D and flat experiences.
- Keep all profile facts aligned with the main portfolio and do not introduce unverified claims.

## Validation

~~~bash
npm run lint
npm run typecheck
npm test
npm run build
~~~

Test /mission-control/ on a WebGL-capable desktop and verify /flat/ on mobile and reduced-motion settings.
