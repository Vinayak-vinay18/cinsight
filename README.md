CINsight

Decode India’s corporate identifiers, in the browser.

CINsight checks the structure of Indian Corporate Identity Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs), and decodes what a CIN contains. It was built as an internship take-home assignment for FileSure.

Important: CINsight performs structural validation only. It does not query Ministry of Corporate Affairs (MCA) records, so it cannot confirm that a company or LLP exists, is registered, active or listed.

Contents
Overview
Problem statement
Key features
Validation rules
CIN structure
Technology stack
Architecture
Folder structure
Getting started
Testing
Production build
Screenshots
Limitations
Future improvements
Author
Overview

Paste up to 500 identifiers, one per line. Each unique identifier gets its own result with a status, decoded fields or specific errors. All processing happens client-side: there is no backend, database, API key or sign-in.

Problem statement

A CIN packs listing status, industry code, state, incorporation year, ownership class and registration number into 21 characters. Reading it by hand is slow, and typing mistakes are easy to miss, especially across a long list. CINsight splits each identifier into its parts and says which part is wrong.

Key features
Bulk checking of mixed CINs and LLPINs, up to 500 non-blank lines
Input clean-up: trims spaces, skips blank lines, accepts lowercase and AAA-1234
Duplicate merging, with the number of times each identifier was entered
Three statuses: structurally valid, needs manual verification, invalid
Specific error messages for each failing CIN segment
Summary counts for unique identifiers, valid CINs, valid LLPINs, review and invalid
Expandable result cards with “Copy identifier” and “Copy details”
CSV export with protection against spreadsheet formula injection
Interactive CIN breakdown, a short LLPIN guide and a “How it works” section
Sample data, clear button, entry and character counters, toast messages
Responsive layout with a collapsible mobile menu
Validation rules

Input is trimmed and uppercased. A hyphen is removed only from the AAA-1234 shape.

Input shape (letters and digits only)	Treated as
18–24 characters	CIN (must be exactly 21 to pass)
5–9 characters, starting with 2–4 letters then a digit	LLPIN (must match AAA1234 to pass)
Anything else	Unrecognized format

The wider ranges let a near-miss, such as a 20-character CIN, receive a useful error.

CIN

Every segment is checked separately, so one result can report several errors:

Character 1 is L or U
Industry code is 5 digits
State code is in the lookup table
Year is 4 digits, from 1850 to the current year
Classification is 3 letters
Registration number is 6 digits

A well-formed CIN with a classification code that is not in the table is marked Needs manual verification.

Recognized classification codes: PLC, PTC, OPC, NPL, FTC, FLC, GOI, SGC, GAP, GAT, ULL, ULT.

LLPIN

Three letters followed by four digits (AAA1234). No state, year or ownership details are inferred from it.

CIN structure

Example: L17110MH1973PLC019786

Positions	Example	Meaning
1	L	Listing status (L listed, U unlisted)
2–6	17110	Industry code (shown as is, not named)
7–8	MH	State of registered office
9–12	1973	Year of incorporation
13–15	PLC	Company classification
16–21	019786	Registrar of Companies (ROC) registration number

The listing status is what the identifier encodes, not a live check.

Technology stack
Area	Tools
UI	React 19, TypeScript
Build	Vite 8
Styling	Tailwind CSS 4, Geist (Google Fonts)
Icons	Lucide React
Testing	Vitest
Architecture
Textarea input
parse(): split, normalize, de-duplicate
check(): CIN or LLPIN rules
Code tables
Result objects
Result cards and summary
CSV export
Logic is separate from UI. The validator has no React dependency, so it is tested directly.
Reference data is separate from logic. Code tables can be updated without touching validation.
One typed Result shape feeds the cards, the summary, copied text and CSV.
Folder structure
text
cinsight/
├── src/
│   ├── data/codes.ts        # State and classification tables
│   ├── utils/validator.ts   # Normalization, parsing, CIN and LLPIN rules
│   ├── utils/csv.ts         # Status labels and CSV export
│   ├── App.tsx              # Navigation, input, results
│   ├── Guide.tsx            # CIN guide, LLPIN note, how it works, footer
│   ├── index.css            # Tailwind theme and shared styles
│   └── main.tsx             # Entry point
├── tests/validator.test.ts
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
Getting started

Requires Node.js 22.12 or later in the 22.x line, or Node.js 24+, and npm.

bash
git clone https://github.com/Vinayak-vinay18/cinsight.git
cd cinsight
npm install
npm run dev

Open the local address Vite prints (usually http://localhost:5173).

Testing
bash
npm test

The suite has 18 tests covering CIN decoding and rejection cases, LLPIN formats, unknown classification codes, blank and duplicate lines, 500 entries and CSV output. It does not include UI or end-to-end tests.

Production build
bash
npm run build     # type-check, then build into dist/
npm run preview   # serve the build locally

For static hosting such as Vercel or Netlify, use build command npm run build and output directory dist.

Screenshots

Screenshots to be added.

View	Screenshot
Home and input	Placeholder
Validation results	Placeholder
CIN breakdown	Placeholder
Mobile layout	Placeholder
Limitations
Structure is not registration. A made-up identifier can pass. Verify with official MCA records.
Code tables are unofficial and have not been checked against an MCA master list. They may be incomplete or outdated.
Industry codes are not translated into industry names.
The 1850 minimum year is a sanity limit chosen for this project, not an MCA rule.
LLPIN checks cover the format only.
Future improvements

These are ideas and are not implemented:

Verify code tables against official sources
Map industry codes to names using the correct classification edition
Add component and end-to-end tests
Split the UI into smaller components
Upload identifiers from a CSV file
Filter and search results

## 🚀 Live Demo



[Open CINsight](https://cinsight-eight.vercel.app)



Author

Vinayak-vinay18, third-year Computer Science Engineering student.