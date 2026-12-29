# Validation rules (six open decisions approved 29 Dec 2026; code tables still to be confirmed)

Researched 29 Dec 2026. These rules check **structure only**. They cannot show that an entity exists, is active or is compliant.

## Evidence levels
- **A**: government page opened and read during research
- **B**: a real-looking CIN with this code seen in search results from a third-party company-data site
- **C**: third-party explainers only. Needs confirmation

No official MCA specification of the CIN or LLPIN was found. Treat every format rule below as observed convention.

## CIN (21 characters)
| Pos | Segment | Rule | If broken |
|---|---|---|---|
| 1 | Listing status | L or U | Invalid |
| 2-6 | Industry (NIC) code | 5 digits. Meaning not checked, because NIC versions differ by issue date | Invalid if not digits |
| 7-8 | State / RoC code | Lookup table | Needs review if 2 letters but unknown |
| 9-12 | Year | 4 digits, 1850 to current year | Invalid |
| 13-15 | Company class | Lookup table | Needs review if 3 letters but unknown |
| 16-21 | Registration number | 6 digits | Invalid |

## State and RoC codes
| Codes | Meaning | Evidence / note |
|---|---|---|
| MH, KA, KL, RJ, PY, UP, OR | Maharashtra, Karnataka, Kerala, Rajasthan, Puducherry, Uttar Pradesh, Odisha | B |
| PN | Pune RoC (Maharashtra) | B |
| DC | Delhi-II RoC (Delhi), from 2026 | B |
| MR | Mumbai-I RoC (Maharashtra), from 2026 | B |
| ME | Nagpur RoC (Maharashtra), from 2026 | B |
| UW | Uttar Pradesh, new RoC from 2026 | B. Office name unclear |
| WR | West Bengal, new RoC from 2026 | B |
| AN, AP, AR, AS, BR, CH, DD, DL, DN, GA, GJ, HP, HR, JH, JK, LD, ML, MN, MP, MZ, NL, PB, SK, TN, TR, WB | Usual state/UT abbreviations | C |
| CT | Chhattisgarh (CG is not accepted as known) | C |
| TG, TS | Telangana. Both have been issued or converted over time | C |
| OD | Odisha, newer spelling | C |
| UR, UT | Uttarakhand | C |
| LH | Ladakh (LA is not accepted as known) | C |
| TZ | Coimbatore RoC (Tamil Nadu) | C |

The new RoC offices took effect on 16 February 2026 (PIB release, level A). The release does not mention CIN codes; the code-to-office mapping comes from level B.

## Company class codes
| Code | Meaning | Evidence |
|---|---|---|
| PLC | Public limited company | B |
| PTC | Private limited company | B |
| PLN | Public limited Nidhi company | B for the code, C for the meaning |
| OPC | One Person Company | C |
| NPL | Not-for-profit (Section 8) company | C |
| GOI | Government of India company | C |
| SGC | State Government company | C |
| FTC | Private subsidiary of a foreign company | C |
| FLC | Disputed: "financial lease company" or "public subsidiary of a foreign company" | C, conflicting |
| GAP / GAT | Public / private company, limited by guarantee or association | C, wording varies |
| ULL / ULT | Public / private unlimited company | C |

## LLPIN
- `AAA-1234`: 3 letters A-Z, one hyphen, 4 digits.
- Encodes no state, year or listing status. These are shown as "Not encoded".
- `AAA1234` is Invalid, with the hyphenated form suggested. It is not auto-corrected.
- Evidence: C (several explainers agree). One source claims the third character can be a digit; it is unsupported elsewhere.
- Out of scope, rejected with a specific message: foreign LLP (FLLPIN) and foreign company (FCRN) numbers.

## Input handling
- Trim outer whitespace (including non-breaking spaces) and uppercase.
- Internal whitespace, invisible characters and look-alike Unicode letters are Invalid and named in the error.
- Blank lines are ignored. Duplicates are compared after normalisation and flagged, not removed.
- More than 500 identifiers: block validation and say how many are over.

## Warnings (do not change validity)
- L combined with PTC or OPC is unusual.
- Registration number 000000 is suspicious.

## Known limitations
- A wrong digit that still fits the pattern cannot be detected.
- A CIN can change when a company lists, converts or moves state, so an old CIN can pass.
- The year and class describe what the CIN encodes, not the current record.

## To confirm before release
1. Check state and class codes against MCA Company Master Data on data.gov.in.
2. Confirm LLPIN format on the MCA portal or an MCA list of LLPs (MCA pages failed to load here).

## Sources
- A: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210213&reg=3&lang=1
- B: https://www.indiafilings.com/search/mihico-global-private-limited-cin-U62099DC2026PTC470818
- B: https://www.indiafilings.com/search/venh-technologies-private-limited-cin-U62090MR2026PTC473418
- B: https://www.indiafilings.com/search/stoneforge-labs-private-limited-cin-U62099ME2026PTC475036
- B: https://vaidamconsultancy.in/company/
- B: https://www.trust.fundraksha.com/company/ankan-electronics-india-private-limited-u62099wr2026ptc293076
- B: https://www.indiafilings.com/search/asterindia-nidhi-limited-cin-U65990OR2020PLN033686
- C: https://ofinlegal.com/tools-calculators/cin-llpin-lookup/
- C: https://legaljini.com/tools/cin-search/
- C: https://www.incorpx.io/blog/llpin-llp-identification-number
