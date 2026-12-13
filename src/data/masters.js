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

// Dates for each term's column header, from USC's academic calendar (arr.usc.edu):
// first day of classes to the last day of final exams.
export const terms = {
  "Fall 2026": { start: "2026-08-24", end: "2026-12-16" },
  "Spring 2027": { start: "2027-01-11", end: "2027-05-12" },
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
    id: "hti-lab",
    code: "HTI Lab",
    short: "Supervised Research",
    name: "Human Technology Interaction Lab: Supervised Research",
    term: "Spring 2027",
    summary:
      "Selected by the faculty leadership of USC's Human Technology Interaction (HTI) Lab, led by Professor Thanassis Rikakis, for a supervised research position (2 units, about 6 hours a week).",
    highlights: [
      "My research: quantitative and qualitative documentation and analysis of the Materials Science and Engineering for Product Innovation course.",
      "The results will be built into the Iovine and Young Academy's tool kit.",
    ],
    advisor: { name: "Sreejesh Moolayadukkam", href: "https://www.linkedin.com/in/sreejesh-moolayadukkam-55620159/" },
    upcoming: "Research starts January 2027",
  },
  {
    id: "idsn-599",
    code: "IDSN 599",
    short: "Product Management",
    name: "Special Topics: Product Management for Challenge-Based Innovation",
    term: "Fall 2026",
    summary:
      "Two startup pitches, each taken from a blank page to investors with a product team: Ecotein, the semester project, and greenroom, the final project. Each one meant problem research, customer personas, a value proposition, go-to-market, market sizing, competitive analysis, pricing, and a five-year pro forma.",
    caseStudy: ["ecotein", "greenroom"],
  },
  {
    id: "idsn-538",
    code: "IDSN 538",
    short: "Extended Reality",
    name: "Extended Reality Technologies",
    term: "Fall 2026",
    summary: "Working with XR wearables and the principles of UX and UI design for extended reality.",
    caseStudy: "understudy",
  },
];

/* Template for a new class:
  {
    id: "idsn-xxx",              // used in the page link, e.g. masters.html#idsn-xxx
    code: "IDSN XXX",
    short: "Short name",         // shown on its block in the semester grid
    name: "Class name",
    term: "Spring 2027",
    when: "Tuesdays",             // optional: when it meets, shown on its block
    dates: ["2027-02-04", "2027-02-08"],  // optional: for a class shorter than the semester
    summary: "One or two sentences on what the class covered.",
    highlights: ["Something you made or learned", "Another one"],   // optional
    links: [{ label: "Final project (PDF)", href: "https://..." }],  // optional
    finalProject: "project-id",   // optional: id of the final project in projects.js; shows a card linking to it
    upcoming: "Final project coming soon",                         // optional placeholder; remove once the project is up
  },
*/
