// The Master's Program page. Each class is one entry in `courses`, newest first.
// To add a class, copy the template at the bottom of this file into the list and fill it in.
// `caseStudy` is optional: set it to "ecotein", "greenroom" or "understudy" (or a list of them) to show full project write-ups.

export const program = {
  degree: "M.S. Integrated Design, Business, and Technology",
  school: "University of Southern California",
  started: "August 2026",
  intro:
    "I started my master's at USC in August 2026, alongside my job at Disney Streaming. The program sits between engineering, design and business, and this page collects the classes and projects from it.",
};

// Shown beside a term's class count, e.g. for a semester that hasn't started yet.
export const termNotes = {
  "Spring 2027": "upcoming",
};

// The semester calendar at the top of each term. Dates are USC's academic calendar
// (arr.usc.edu). A class's bar runs from `start` to `classesEnd` unless the class sets its own `dates`.
// `kind` styles a key date: "range" (a span like finals) or "break" (no classes).
export const terms = {
  "Fall 2026": {
    start: "2026-08-24",
    classesEnd: "2026-12-04",
    end: "2026-12-16",
    keyDates: [
      { date: "2026-08-24", label: "Classes begin" },
      { date: "2026-11-25", until: "2026-11-29", label: "Thanksgiving break", kind: "break" },
      { date: "2026-12-04", label: "Last day of classes" },
      { date: "2026-12-09", until: "2026-12-16", label: "Final exams", kind: "range" },
    ],
  },
  "Spring 2027": {
    start: "2027-01-11",
    classesEnd: "2027-04-30",
    end: "2027-05-12",
    keyDates: [
      { date: "2027-01-11", label: "Classes begin" },
      { date: "2027-03-14", until: "2027-03-21", label: "Spring recess", kind: "break" },
      { date: "2027-04-30", label: "Last day of classes" },
      { date: "2027-05-05", until: "2027-05-12", label: "Final exams", kind: "range" },
    ],
  },
};

export const courses = [
  {
    id: "idsn-536",
    code: "IDSN 536",
    short: "Networked Objects",
    name: "Designing Networked Objects: From IoT to Smart Environments",
    term: "Spring 2027",
    summary:
      "An introduction to interaction design through physical computing: learning the technical basics to build innovative, interactive experiences into physical objects.",
  },
  {
    id: "idsn-528",
    code: "IDSN 528",
    short: "IP Law",
    name: "Using Intellectual Property Laws to Protect Your Products and Ideas",
    term: "Spring 2027",
    summary:
      "A working understanding, for business and design students, of the legal tools that protect ideas, creative work and brands, and practical strategies for licensing, enforcing and safeguarding a company's intellectual property.",
    highlights: [
      "Covers copyright (including fair use and the recent AI cases), trademark, trade secrets, and state-law theories like right of publicity and idea-submission claims, with patents touched on briefly to show how they differ.",
      "Taught for non-lawyers: explaining legal concepts in plain English, reading court opinions and statutes, and building the arguments raised in IP disputes, in writing and out loud.",
    ],
  },
  {
    id: "idsn-515",
    code: "IDSN 515",
    short: "Residential",
    name: "Professional Practices Residential",
    term: "Spring 2027",
    dates: ["2027-02-04", "2027-02-08"],
    when: "Feb 4–8, on campus",
    summary:
      "A five-day residential on campus, February 4 to 8, 2027, with industry partner Fastport Honda. Working in interdisciplinary teams, we'll design solutions that combine physical products, AI and operational data to make transportation safer, smarter and more sustainable.",
    highlights: [
      "Areas we'll explore: AI-assisted routing, dispatch and fleet operations; smart charging and mobility infrastructure; data-driven and agentic AI systems; and new products and service models for commercial transportation.",
      "Each team will identify an unmet customer need and deliver customer insights, high-fidelity visualizations, an AI and data strategy, a business model and pilot success metrics.",
    ],
  },
  {
    id: "idsn-599",
    code: "IDSN 599",
    short: "Product Management",
    name: "Special Topics: Product Management for Challenge-Based Innovation",
    term: "Fall 2026",
    summary:
      "A semester working in a five-person product team to take a product from a blank page to an investor pitch: problem research, value proposition, go-to-market, market sizing, competitive analysis and a five-year pro forma.",
    caseStudy: ["ecotein", "greenroom"],
  },
  {
    id: "idsn-538",
    code: "IDSN 538",
    short: "Extended Reality",
    name: "Extended Reality Technologies",
    term: "Fall 2026",
    when: "Tuesdays",
    summary: "Working with XR wearables and the principles of UX and UI design for extended reality.",
    caseStudy: "understudy",
  },
];

/* Template for a new class:
  {
    id: "idsn-xxx",              // used in the page link, e.g. masters.html#idsn-xxx
    code: "IDSN XXX",
    short: "Short name",         // shown on the semester calendar bar
    name: "Class name",
    term: "Spring 2027",
    when: "Tuesdays",             // optional: when it meets, shown on its calendar tile
    dates: ["2027-02-04", "2027-02-08"],  // optional: for a class shorter than the semester
    summary: "One or two sentences on what the class covered.",
    highlights: ["Something you made or learned", "Another one"],   // optional
    links: [{ label: "Final project (PDF)", href: "https://..." }],  // optional
    finalProject: "project-id",   // optional: id of the final project in projects.js; shows a card linking to it
    upcoming: "Final project coming soon",                         // optional placeholder; remove once the project is up
  },
*/
