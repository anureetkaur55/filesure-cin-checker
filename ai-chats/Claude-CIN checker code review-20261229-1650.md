# CIN checker code review

**Created:** 12/29/2026 15:58:45  
**Updated:** 12/29/2026 16:22:48  
**Exported:** 12/29/2026 16:50:21  
**Link:** [https://claude.ai/chat/df44ab95-5411-3a14-b896-fdcaca78cc87](https://claude.ai/chat/df44ab95-5411-3a14-b896-fdcaca78cc87)  

## User:

> 12/29/2026 15:58:48

```text
# PROJECT: FILESURE — CIN & LLPIN BULK VALIDATOR

Act as a senior full-stack engineer, product architect, UI/UX designer, QA engineer and AI-assisted development partner.

I have received a take-home assignment from FileSure (https://filesure.in). I need to build a professional, production-quality CIN and LLPIN checker that demonstrates excellent engineering, thoughtful architecture, accurate validation, polished design and effective use of AI.

This is a competitive hiring assignment. The project will be assessed on:

- AI steering: 35 points
- System architecture: 20 points
- Functionality: 20 points
- Presentation: 15 points
- Design: 10 points

Do not build a basic student project. Build something that could realistically be launched as a feature on FileSure.in and used by Chartered Accountants, company secretaries, lawyers, compliance professionals and business owners.

## 1. PROJECT OBJECTIVE

Build a web application where users can paste multiple Indian Corporate Identity Numbers (CINs) and LLP Identification Numbers (LLPINs), one identifier per line.

The application must validate every identifier and explain its meaning.

For each identifier, display:

1. Whether it is valid or invalid.
2. Exact reason if invalid.
3. Whether it represents a company or LLP.
4. Whether the company is listed or unlisted.
5. State of registration.
6. Year of incorporation or registration.
7. Company type, such as:
   - Public limited company
   - Private limited company
   - One Person Company
   - Government company
   - Section 8 company
   - Other supported classifications.
8. A readable breakdown of the identifier.

IMPORTANT: Distinguish structural validation from verification against actual MCA records. Do not claim that an identifier is officially registered, active, or currently compliant unless an authoritative live source confirms it.

## 2. TECHNOLOGY STACK

Use:

- React
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- Lucide React icons
- React hooks for state management
- Vitest for unit testing
- React Testing Library where useful
- Vercel for deployment
- Git and GitHub for version control

Use a modular and maintainable architecture.

Avoid unnecessary backend infrastructure. This assignment can be implemented as a client-side application because the required task is structural CIN/LLPIN validation.

Do not introduce unnecessary dependencies.

## 3. RESEARCH THE CIN FORMAT BEFORE CODING

Research and document the official Indian CIN format using reliable sources, preferably MCA documentation and official government material.

A standard CIN contains 21 characters.

Example:
L17110MH1973PLC019786

Understand and implement the following structure:

Positions:
- Character 1: Listing status (L or U).
- Characters 2–6: Industry/activity classification code.
- Characters 7–8: State code.
- Characters 9–12: Year of incorporation.
- Characters 13–15: Company classification.
- Characters 16–21: Registration number.

Research actual valid state/union territory codes and company classification codes.

Do not assume every alphabetic or numeric combination is valid.

Implement a proper lookup-based validation system.

Important classification examples include:
- PLC: Public Limited Company
- PTC: Private Limited Company
- OPC: One Person Company

Research additional applicable classifications instead of inventing them.

Research LLPIN format independently. The example supplied in the assignment is AAA-1234.

Determine the official format and validate it based on reliable evidence. Do not assume that the example alone defines the complete format.

Create a research document at:

docs/VALIDATION_RULES.md

Document:
- CIN structure
- LLPIN structure
- State codes
- Company classifications
- Listing codes
- Validation rules
- Sources
- Known limitations

Do not silently reject a potentially valid identifier because of an incomplete lookup table.

## 4. VALIDATION ENGINE

Build the validation engine independently from the UI.

Suggested structure:

src/
  utils/
    cinValidator.js
    llpinValidator.js
    identifierParser.js
  constants/
    stateCodes.js
    companyTypes.js
    validationMessages.js

Create functions with clear responsibilities:

validateIdentifier(input)
validateCIN(cin)
validateLLPIN(llpin)
parseCIN(cin)
parseLLPIN(llpin)

Each validator should return a consistent structured object.

Example:

{
  input: "L17110MH1973PLC019786",
  normalized: "L17110MH1973PLC019786",
  identifierType: "CIN",
  isValid: true,
  errors: [],
  details: {
    listingStatus: "Listed",
    industryCode: "17110",
    stateCode: "MH",
    state: "Maharashtra",
    incorporationYear: 1973,
    companyTypeCode: "PLC",
    companyType: "Public Limited Company",
    registrationNumber: "019786"
  }
}

For invalid identifiers, return meaningful errors.

Examples:

- Invalid length: Expected 21 characters, received 18.
- Invalid listing code: Expected L or U.
- Invalid state code: Unknown state code XX.
- Invalid year: Year must be a plausible four-digit incorporation year.
- Invalid company classification: Unsupported classification code.
- Invalid registration number: Expected six numeric digits.

For LLPIN, use the researched format and explain exactly which segment is invalid.

Validation requirements:

- Trim leading and trailing whitespace.
- Normalize case where appropriate.
- Reject internal whitespace unless the official format permits it.
- Handle empty lines.
- Handle duplicate entries.
- Distinguish CIN from LLPIN.
- Never crash on unexpected input.
- Never silently convert malformed identifiers into valid ones.
- Return precise and human-readable error messages.

Do not treat the industry code as a random five-digit number without considering the official coding system. Clearly document the level of validation performed.

## 5. USER INTERFACE AND DESIGN

Create a premium legal-tech SaaS interface.

Brand direction:

Product name: FileSure CIN Checker

Visual style:
- Professional
- Minimal
- Trustworthy
- Premium
- Modern fintech/legal-tech aesthetic

Suggested palette:
- Deep navy: #101828
- Primary blue: #2563EB
- Background: #F8FAFC
- White cards
- Green for valid
- Red for invalid
- Neutral slate for secondary information

Typography:
- Inter or a similar modern sans-serif.
- Strong heading hierarchy.
- Excellent readability.
- Consistent spacing.

Avoid:
- Excessive gradients
- Unnecessary animations
- Oversized decorative elements
- Excessive shadows
- Generic AI-generated dashboard appearance
- Cluttered layouts

Design for both desktop and mobile.

### Main page structure

A. Navigation bar

- FileSure logo/wordmark.
- CIN Checker label.
- Small "Bulk Validation" indicator.
- Professional and minimal navigation.

B. Hero section

Heading:
"Decode your company's identity."

Subheading:
"Validate CINs and LLPINs in bulk. Understand registration details, company classifications and listing status in seconds."

C. Input section

Provide a large, well-designed multiline textarea.

Placeholder:

Paste CINs or LLPINs here, one per line...

Include:
- Character/identifier count.
- Clear input button.
- Sample data button.
- Validation button.
- Helpful input guidance.
- Maximum batch limit of 500 identifiers.

D. Results dashboard

After validation, display:

- Total identifiers.
- Valid identifiers.
- Invalid identifiers.
- Companies.
- LLPs.

Use clean statistic cards.

E. Results table

Columns:

1. Identifier
2. Type
3. Validation status
4. Listing status
5. State
6. Incorporation year
7. Company type
8. Actions

Make the table responsive.

On mobile, convert table rows into readable result cards instead of forcing horizontal scrolling.

F. Detailed result view

Clicking a result should reveal a detail panel or modal with:

- Original input
- Normalized identifier
- Validity
- Every decoded CIN/LLPIN segment
- Explanation of each segment
- Exact validation errors
- Structural validation disclaimer

G. Export functionality

Implement:
- Download results as CSV.
- Export both valid and invalid entries.
- Include original input, normalized value, identifier type, status, errors and decoded fields.
- Use proper CSV escaping.
- Ensure exports work without a backend.

H. Additional UX details

- Empty state.
- Loading/processing state.
- Success state.
- Error state.
- No-results state.
- Duplicate identifier indication.
- Long-input handling.
- Accessible buttons and labels.
- Keyboard accessibility.
- Clear hover and focus states.
- Helpful tooltips where useful.

## 6. INPUT EDGE CASES

Test all of the following:

1. Empty textarea.
2. Only blank lines.
3. One valid CIN.
4. Multiple valid CINs.
5. Valid and invalid mixed entries.
6. Lowercase CIN.
7. Leading and trailing spaces.
8. Internal spaces.
9. CIN with fewer than 21 characters.
10. CIN with more than 21 characters.
11. Invalid state code.
12. Invalid listing character.
13. Invalid company classification.
14. Invalid year.
15. Invalid registration number.
16. Valid LLPIN.
17. Invalid LLPIN.
18. Random text.
19. Numbers only.
20. Special characters.
21. Duplicate CINs.
22. Duplicate LLPINs.
23. Very long input.
24. More than 500 identifiers.
25. Unicode and unusual whitespace.

The application must handle these gracefully.

Do not fabricate successful results for malformed data.

## 7. TESTING

Write meaningful automated tests using Vitest.

Test:
- CIN parsing.
- CIN validation.
- LLPIN validation.
- State code lookups.
- Company classification lookups.
- Listing status.
- Error generation.
- Normalization.
- Duplicates.
- Batch processing.
- Export CSV.
- Boundary conditions.

Include positive, negative and edge-case tests.

Run all tests and fix failures.

Do not claim tests pass unless you actually execute them.

## 8. ARCHITECTURE AND CODE QUALITY

Use a clean structure such as:

src/
  components/
    Navbar.jsx
    Hero.jsx
    InputPanel.jsx
    StatsCards.jsx
    ResultsTable.jsx
    ResultCard.jsx
    DetailPanel.jsx
    ExportButton.jsx
    EmptyState.jsx
    Footer.jsx

  utils/
    cinValidator.js
    llpinValidator.js
    identifierParser.js
    exportCSV.js

  constants/
    stateCodes.js
    companyTypes.js

  hooks/
    useIdentifierValidation.js

  pages/
    Home.jsx

  App.jsx
  main.jsx
  index.css

You can modify this structure if there is a technically better approach.

Requirements:
- Reusable components.
- Separation of business logic and presentation.
- Descriptive variable and function names.
- No unnecessary prop drilling.
- No duplicated validation logic.
- No hardcoded validation results.
- No fake API calls.
- No dead buttons.
- No console errors.
- No unnecessary complexity.

## 9. SECURITY AND DATA PRIVACY

Since this application processes company identifiers:

- Process data locally in the browser.
- Do not transmit identifiers to third-party APIs.
- Do not store submitted identifiers unnecessarily.
- Do not expose sensitive data in console logs.
- Avoid unsafe HTML rendering.
- Clearly explain that this is structural validation, not official MCA verification.

## 10. AI-ASSISTED DEVELOPMENT REQUIREMENTS

This assignment specifically evaluates how effectively I steer AI.

Do not simply generate everything in one uncontrolled step.

Work in phases:

PHASE 1 — RESEARCH

Research CIN and LLPIN formats.

Show me:
- Findings.
- Reliable sources.
- Exact validation assumptions.
- Uncertain or ambiguous rules.

Wait for my review before implementing uncertain rules.

PHASE 2 — ARCHITECTURE

Present the proposed folder structure and validation design.

Explain the main architectural decisions briefly.

PHASE 3 — IMPLEMENTATION

Build the application in manageable stages.

Start with the validation engine, then the interface, then CSV export.

PHASE 4 — TESTING

Create automated tests, run them and fix failures.

PHASE 5 — UI REVIEW

Review the application like a senior product designer.

Identify:
- Visual inconsistencies.
- Poor spacing.
- Confusing interactions.
- Accessibility issues.
- Mobile layout problems.

Fix these issues.

PHASE 6 — DEPLOYMENT

Prepare the project for Vercel deployment.

Check:
- Build command.
- Output directory.
- Environment requirements.
- GitHub readiness.
- Public accessibility.

## 11. IMPORTANT AI BEHAVIOUR

Follow these rules throughout development:

1. Do not make assumptions about official Indian company identification formats without research.
2. Do not invent state codes or company classifications.
3. Do not fabricate data or successful validation outcomes.
4. Do not claim MCA verification when only structural checks are performed.
5. Explain important technical decisions in simple language.
6. If you find a better approach, explain why before making major architectural changes.
7. If an implementation fails, investigate the actual cause rather than applying random fixes.
8. Keep code maintainable and understandable.
9. Do not overwrite existing project files without first inspecting the repository.
10. Do not add features that distract from the core assignment.
11. Do not stop at a visually attractive mockup. All primary interactions must work.
12. Run the application and verify it in the browser if browser tooling is available.
13. Report honestly what has and has not been tested.

## 12. FINAL DELIVERABLES

The completed project should contain:

- Fully functional React application.
- Accurate CIN and LLPIN structural validation.
- Bulk validation.
- Detailed error reporting.
- Decoded identification details.
- Responsive professional interface.
- CSV export.
- Automated tests.
- README.md.
- docs/VALIDATION_RULES.md.
- Public GitHub-ready source code.
- Vercel-ready deployment configuration.

README.md should explain:
- Project overview.
- Features.
- Technology stack.
- Installation.
- Local development.
- Validation methodology.
- Testing.
- Deployment.
- Known limitations.

Do not fabricate deployment links, test results or official data sources.

## 13. FIRST ACTION

Before writing any code:

1. Inspect the existing workspace and repository.
2. Identify whether a project already exists.
3. Research official CIN and LLPIN structures.
4. Verify the meaning of each identifier segment.
5. Present your research findings and proposed architecture.
6. Identify uncertain rules that need verification.

Then proceed phase by phase.

My objective is to submit a technically correct, polished, reliable and interview-ready project that demonstrates strong engineering judgment and effective AI collaboration.

Treat quality, correctness and usability as more important than rushing to generate code.
```

## Assistant:

> 12/29/2026 16:00:03

> Checking the workspace and research steps before review.
>
> - Checking the workspace and research steps before review.
> - **Done**

I'll check the workspace first, then research the CIN and LLPIN formats. I won't write app code until you've reviewed the findings.

> Checking whether other applicants' repos are similar.
>
> - Ran a command
> - Searched the web
> - Searched the web
> - Searched the web
> - Searched the web
> - Updated memory
> - Checking whether other applicants' repos are similar.
> - **Done**

The search turned up two things to check against primary sources: several new Registrar offices reportedly opened in 2026, and several state codes appear in two spellings.

> Planning the reply with source citations.
>
> - Searched the web
> - Searched the web
> - Couldn't read the page
> - Searched the web
> - Searched the web
> - Searched the web
> - Checking official registry codes and LLPIN formats.
> - Searched the web
> - Searched the web
> - Searched the web
> - Read a page
> - Checking the Noida and Nagpur registrar codes.
> - Read a page
> - Searched the web
> - Matching the remaining records to their registered offices.
> - Read a page
> - Choosing statuses for the validation rules.
> - Ran a command
> - Ran a command
> - Shared files
> - Planning the reply with source citations.
> - **Done**

I've drafted the validation rules in `VALIDATION_RULES.md` and haven't written any app code, so you can review first. There was no existing project or Git repo in my workspace.

## Findings
- **CIN:** the 21-character layout in your brief matches what I found. One explainer notes that MCA has not published a public specification, and I found none either.
- **LLPIN:** explainers describe three letters, a hyphen and four digits, with no other information encoded. So state and year will show as "Not encoded". I couldn't open an MCA page to confirm this.
- **New codes in 2026:** the government announced new Registrar offices from 16 February 2026. CINs listed on company-data sites now carry DC, MR, ME, UW and WR. A checker with only state abbreviations would wrongly reject these real-looking numbers.
- **Weak spot:** many state and company-class codes rest only on third-party sources. The rules file marks the evidence level for each.

## Proposed architecture
```
src/
  domain/      parser, CIN and LLPIN validators, batch processing (plain JS, no React)
  constants/   state codes, company classes, messages
  export/      CSV builder
  hooks/       useIdentifierValidation
  components/  input, stats, table/cards, detail panel
tests/
```
- **Logic separate from UI:** every rule can be tested without rendering anything.
- **One result shape** for CIN, LLPIN and unrecognised input, so the table, detail view and CSV share it.
- **No router, state library or backend:** it's one page, and identifiers stay in the browser.
- **Safe CSV:** escape values and neutralise spreadsheet formulas, since pasted input is untrusted.

## Decisions for you
| # | Question | My recommendation |
|---|---|---|
| 1 | A well-formed CIN has an unknown state or class code. What status? | **Needs review**, a third status. It conflicts slightly with "valid or invalid", but follows your rule against silent rejection. |
| 2 | Accept both spellings (OR/OD, TG/TS, UR/UT)? | Yes |
| 3 | `AAA1234` without the hyphen? | Invalid, and suggest `AAA-1234` |
| 4 | Listed combined with private or One Person Company? | Valid, with a warning |
| 5 | More than 500 entries? | Block and say how many to remove, rather than silently cutting |
| 6 | Industry code? | Check for five digits only, and say so in the app |

**Other applicants:** searching turned up public GitHub repos that appear to answer this same FileSure task. I saw their rule summaries in the results. Treat them as competition, not as sources, and don't copy them.

**What would help most:** if you can download a sample of MCA Company Master Data from data.gov.in and attach it, I can check the state and class codes against it.

Reply "approve" or list your changes, and I'll build the validation engine and its tests first. Since AI steering is 35 points, I also suggest we keep a short log of your decisions and why you made them, starting with these six.

## User:

> 12/29/2026 16:01:20

approve

## Assistant:

> 12/29/2026 16:02:48

> Designing the identifier normalization and type detection.
>
> - Designing the identifier normalization and type detection.
> - **Done**

Approved. I'll build the validation engine and its tests now, then pause before the interface so you can check how it behaves.

> - Added to memory
> - Ran a command
> - Checking the docs for consistency.
> - Ran a command
> - Shared files
> - **Done**

The validation engine is built, and all 49 automated tests pass. There's no interface yet, and the code is in `filesure-cin-checker.zip`.

This is what it does with sample input:

| Input | Result |
|---|---|
| `L17110MH1973PLC019786` | Valid |
| `u62099dc2026ptc470818` | Valid (uppercased; DC is a 2026 Registrar code) |
| `U72900XX2015PTC123456` | Needs review: unknown state code XX |
| `L17110MH1973PLC01978` | Invalid: expected 21 characters, received 20 |
| `AAA1234` | Invalid: missing hyphen, suggests `AAA-1234` |
| The first CIN again | Valid, flagged as a duplicate of line 1 |

**Choices I made while building, for you to check:**
- **Wrong length:** only the length (and any illegal characters) is reported, because the segment positions can't be trusted.
- **Invalid entries:** they get no decoded fields, such as state or year, so nothing looks verified. The segment-by-segment breakdown is still there to show what failed.
- **Company and LLP counts:** they leave out invalid entries.
- **Look-alike characters:** full-width digits, invisible characters and similar are rejected and named, never silently converted.

`docs/AI_LOG.md` records your six approvals. Add a sentence of your own reasoning under each, so you can defend them in an interview.

**Next is the interface:** input panel, summary cards, results table with mobile cards, and the detail view. CSV export, a browser and accessibility review, and Vercel setup follow. Say **"continue"** to start it, or tell me what to change in the engine first.

## User:

> 12/29/2026 16:04:19

continue

## Assistant:

> 12/29/2026 16:06:59

> Setting up the task list and the component plan.
>
> - Setting up the task list and the component plan.
> - **Done**

Next I'm building the interface and CSV export, then I'll test it in a real browser and add the Vercel configuration. I won't deploy anything publicly yet.

> Checking the status display for unknown codes.
>
> - Added a task
> - Added a task
> - Added a task
> - Added a task
> - Added a task
> - Ran a command
> - Ran a command
> - Setting up the browser review with Playwright.
> - Ran a command
> - Read a file
> - Read a file
> - Read a file
> - Read a file
> - Checking the status display for unknown codes.
> - **Done**

The screenshots show two things to fix. The line number wraps awkwardly in narrower table columns, and an unknown state code shows as a bare dash. I'll fix both and write the README.

> Checking the preview image and packaging the output.
>
> - Ran a command
> - Checking the preview image and packaging the output.
> - Shared files
> - **Done**

The app now works end to end: bulk input, summary cards, a results table that becomes cards on mobile, a detail panel and CSV export. All 60 tests pass and the production build succeeds. The code is in `filesure-cin-checker.zip`, and `filesure-preview.png` shows the desktop results.

**Checked in Chrome at 1280, 1024, 375 and 320 px**
- The automated accessibility scan (axe-core) found no violations.
- There was no horizontal scrolling, no console errors and no requests to outside servers.
- 500 identifiers validated and displayed in under half a second on this machine.

**Not tested:** Safari, Firefox, a real phone or a screen reader. Try it on your phone once it's online.

**Before you submit**
1. **Run it yourself:** unzip it, then run `npm install` and `npm run dev`.
2. **Check the code tables:** many state and company-class codes still rest on third-party sources. A data.gov.in sample would settle most of them.
3. **Write your reasoning** in `docs/AI_LOG.md`, and read the validators until you can explain them without help.
4. **Check the assignment's rules on AI use and branding.** The footer says this is your prototype and not an official FileSure product; I'd keep that line.

**Deployment:** the Vercel configuration is ready, but nothing is public yet. You can push the folder to a new GitHub repository and import it in Vercel. Or I can deploy it through your connected Vercel account if you say so; that would give it a web address that others may be able to open.

## User:

> 12/29/2026 16:22:04

Act as a senior engineering interviewer. Review this complete project as if you were evaluating it for a competitive full-stack developer role. Identify architectural weaknesses, edge cases, bugs, misleading validation claims and code-quality problems. Ask me challenging questions about the implementation and help me understand the reasoning behind each major technical decision. Do not invent achievements or test results.

## Assistant:

> 12/29/2026 16:22:48

> Checking the wording of the status messages.
>
> - Checking the wording of the status messages.
> - **Done**

I'll re-read the code and try to break it before judging it. I wrote much of it, so treat this as a self-review with that blind spot.

> Planning how to present the review findings and questions.
>
> - Ran a command
> - Planning how to present the review findings and questions.
> - **Done**

**Verdict:** a solid prototype with clean separation, but I wouldn't yet call it production quality. Its weakest point is that "Valid" sounds more certain than the evidence behind it. All 60 tests still pass, and the problems below are ones they don't catch. I haven't changed any code.

## Misleading claims (fix first)
1. **Weak codes look as certain as strong ones.** Each state code carries an evidence grade, but nothing reads it. A code backed only by explainer sites shows a plain green "Valid".
2. **Wording overstates.** The badge says "Valid", not "Format valid". The detail view says "Incorporated in 1973" and "Number allotted by the Registrar", which a format check can't know.
3. **Sources are incomplete.** 13 codes are graded as seen on a CIN, but only 6 such links are listed. The LLPIN claim says several explainers agree and cites one.
4. **The browser check can't be reproduced.** The README mentions Chrome and axe testing, but that script isn't in the project.

## Bugs and edge cases
| Input or action | What happens | Why it matters |
|---|---|---|
| `AA-1234`, `AAA 1234`, `AAA–1234` | Only "Not recognised" | Your brief asks which segment is wrong |
| CIN with a trailing comma or quotes, as in CSV text | Invalid | Likely when people paste from spreadsheets |
| A line holding only an invisible character | Counted as an identifier | It looks blank to the user |
| `LAPTOPCOMPUTERS12345` | Treated as a company CIN | Type detection is too loose |
| One Person Company dated 1900 | Valid, no warning | The class arrived with the 2013 Act (conversions keep the old year, so warn rather than reject) |
| `AAA-0000` | No warning | A CIN ending `000000` gets one |
| Listed private company | Warning appears only in the detail view | Easy to miss |
| "Duplicates" filter | Shows only the later copies | You can't compare them with the first |

## Architecture and code quality
- **No Git history.** Reviewers often read commits to see how you worked.
- **Scattered strings:** status and type values are retyped in components instead of using the shared constants.
- **Misnamed file:** `segmentHelp.js` also holds the sample data and disclaimer.
- **Double rendering:** the table and mobile cards are both built for every result, with one hidden.
- **Test gaps:** the download function and the validation failure path are untested, and there's no coverage report, lint or CI.

## Why the main decisions were made
| Decision | Reason | Cost |
|---|---|---|
| No backend | Format checks need no server, and identifiers stay private | No check against real records |
| Validators separate from React | Testable alone and reusable | Slightly more files |
| Three statuses | An incomplete table shouldn't reject a real company | Departs from "valid or invalid" |
| Industry code: digits only | CINs use different NIC versions | Nonsense such as `00000` passes |
| Hide decoded fields when invalid | Nothing should look verified | Users lose partial information |
| No auto-correction | A silent guess could name the wrong entity | More manual fixing |

## Your turn
Answer these in your own words. You approved my six recommendations as proposed, so expect an interviewer to probe whether you understand them.

1. `U72900XX2015PTC123456` is "Needs review" but a bad year is "Invalid". Why treat them differently?
2. A CA says your tool passed a CIN that doesn't exist. Is that a bug? What would you change on screen?
3. Why uppercase only `a`–`z` instead of calling `toUpperCase()`?
4. MCA adds a new Registrar code tomorrow. What happens, and which files change?
5. The limit becomes 50,000. What breaks first, and how would you find out?
6. Which part did AI get wrong or leave weak, and how did you catch it?

Send your answer to question 1 and I'll push back as an interviewer would, then we'll go to the next. Or say **"fix"** and I'll start with the misleading claims and the LLPIN messages.

Powered by Claude Exporter (https://www.ai-chat-exporter.net)
