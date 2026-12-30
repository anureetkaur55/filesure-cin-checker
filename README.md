# FileSure CIN Checker

Bulk structural validation and decoding of Indian CINs and LLPINs. A take-home assignment prototype, not an official FileSure product.

> Structural validation only. It does not confirm that an entity is registered, active or compliant.

## Youtube Demo
https://youtu.be/nehZQIyIcow?si=IDnEsAmLXHnbPlHD

## Features
- Up to 500 identifiers, one per line
- Valid / Needs review / Invalid, with the exact segment that failed
- Decoded listing status, state, year and company class
- Duplicate flags, filters, search and a segment-by-segment detail view
- CSV export of every result
- Runs entirely in the browser

## Stack
React, Vite, JavaScript, Tailwind CSS, Lucide, Vitest, React Testing Library. Inter is bundled, so no font service is called.

## Run it
Requires Node 22.12 or later.

    npm install
    npm run dev       # local development
    npm test          # automated tests
    npm run build     # production build in dist/
    npm run preview   # serve the build

## Structure
- `src/domain/` validation logic, independent of React
- `src/constants/` lookup tables
- `src/export/` CSV
- `src/components/`, `src/pages/`, `src/hooks/` interface

## Validation method
Each CIN segment is checked by position. A badly shaped value is Invalid. A well-shaped state or class code missing from the lookup table is Needs review, so an incomplete table does not reject it. LLPINs must match `AAA-1234`. Rules, evidence levels and sources: [docs/VALIDATION_RULES.md](docs/VALIDATION_RULES.md).

## Testing
`npm test` covers the validators, batch handling, CSV escaping and the main interface flows. The build was also checked in Chrome at 1280, 1024, 375 and 320 px with axe-core. Not tested: Safari, Firefox, real phones and screen readers.

## Deploy to Vercel
Push to GitHub and import the repository in Vercel. `vercel.json` sets the build command, `dist` output and security headers, including `connect-src 'none'`. No environment variables are needed.

## Known limitations
- No official MCA specification was found, and many codes rest on third-party sources.
- A wrong digit that still fits the pattern cannot be detected.
- Industry codes are checked for five digits only.
- Excel may drop leading zeros when opening the CSV; import those columns as text.
- Values beginning with `=`, `+`, `-` or `@` gain a leading apostrophe in the CSV to stop formula execution.

## Real Demo
https://filesure-cin-checker-kappa.vercel.app/

<img width="520" height="715" alt="image" src="https://github.com/user-attachments/assets/3ed94b34-8436-4e1d-99e1-966ac9d09a10" />

