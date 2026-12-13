import compressionResults from "../assets/images/compression-results.jpg";
import { publicFile } from "./links.js";

// Newest first. `topics` drive the filter on the Projects page.
// "Currently building" slides at the top of the Projects page, in order. `id` matches a project
// below (its entry is where "Read more" goes). Set `isPublic: true` once a link can be opened by
// anyone; until then the slide shows "Demo link coming soon" instead of an Open button.
export const current = [
  {
    id: "theatermax",
    title: "TheaterMax",
    kicker: "Personal project",
    text: "One place to compare theater tickets across every seller: prices, dates, seats, and lottery and rush deals for Broadway and Off-Broadway.",
    href: "https://naomi-meininger.github.io/theatermax/",
    isPublic: true,
  },
  {
    id: "traitors-draft",
    title: "Traitors Draft League",
    kicker: "Personal project",
    text: "A fantasy draft league for The Traitors Season 5: friends sign in, snake-draft the 23 players live around the round table, and standings update for everyone after each episode.",
    href: "https://naomi-meininger.github.io/traitors-draft/",
    isPublic: true,
  },
];

export const projects = [
  {
    id: "understudy",
    group: "usc",
    title: "Understudy",
    short: "An AR rehearsal partner: rehearse a show's real blocking on a virtual stage with a hologram scene partner.",
    skills: ["Spline", "XR prototyping", "UX/UI design for XR", "Prototyping", "Canva"],
    meta: ["Fall 2026", "Final project, IDSN 538: Extended Reality Technologies", "With Yasmin Aref", "Spline"],
    topics: ["Product", "XR"],
    body: [
      "When a Broadway understudy or swing is put into a show, they can learn the lines alone, but learning the blocking takes a full put-in rehearsal with the cast, crew and stage. That's costly, swings cover many tracks with little stage time for each, and many first full runs happen live in front of a paying audience.",
      "Understudy is an AR rehearsal partner built in Spline, in first- and third-person views. Glowing gold marks show where to stand and when, a hologram scene partner says her line and holds the scene until you answer (or feeds you the line if you're stuck), a quick-change clock gives a five-second warning and fifteen seconds to change, and colliders warn CAREFUL and OUT OF BOUNDS at the edge of the play area.",
    ],
    links: [
      { label: "Read the case study", href: "masters.html#understudy", internal: true },
      { label: "Open the Spline demo", href: "https://my.spline.design/mixamokatespecsgenericmrheadsetsittingstandingoptimize-GKu2mqqmZARtfAenFhdhfkTM/" },
      { label: "Read the presentation (PDF)", href: "understudy-deck.pdf" },
      { label: "Read my journal", href: "https://docs.google.com/document/d/1TufpZPZHJ5SsBEFlHdl_OHOM3mh15cSf1cw88w773IE/view" },
    ],
  },
  {
    id: "theatermax",
    group: "personal",
    title: "TheaterMax",
    short: "Compare theater tickets across every seller: prices, dates, seats, lotteries and rush.",
    skills: ["JavaScript", "Node.js", "GitHub Actions", "REST APIs", "MCP", "Claude", "Partnerships"],
    meta: ["In progress", "Personal project", "JavaScript, Node.js, GitHub Actions"],
    topics: ["Web apps"],
    body: [
      "A site that brings theater ticket sellers into one place, so you can compare prices, dates and seats for Broadway and Off-Broadway shows without checking a dozen websites.",
      "It lists every show with its lowest price, gathers lottery, rush and student deals, and compares sellers side by side on each show page. Scheduled GitHub Actions jobs keep the data fresh, and I'm working with ticket sellers to get live prices through official feeds and APIs.",
    ],
    links: [
      { label: "Open TheaterMax", href: "https://naomi-meininger.github.io/theatermax/" },
      { label: "Code on GitHub", href: "https://github.com/naomi-meininger/theatermax" },
    ],
    status: "Prototype",
  },
  {
    id: "traitors-draft",
    group: "personal",
    title: "Traitors Draft League",
    short: "A live fantasy draft league for The Traitors Season 5, with Google sign-in and live standings.",
    skills: ["JavaScript", "HTML", "CSS", "Firebase", "Claude"],
    meta: ["In progress", "Personal project", "JavaScript, Firebase"],
    topics: ["Web apps"],
    body: [
      "A fantasy draft league for my friends for Season 5 of The Traitors. Friends sign in with Google, name their team and take a seat at an illustrated round table of all 23 players. The commissioner shuffles the order and runs a snake draft, and every pick shows up for everyone live.",
      "After each episode, players log what happened to their own picks (shields, murders, banishments, Traitor reveals) and everyone's points update instantly. The commissioner can adjust the scoring, fix mistakes, upload player portraits and hand the role to someone else. It's a static site on GitHub Pages, with Firebase for sign-in and the shared database.",
    ],
    links: [
      { label: "Open the league", href: "https://naomi-meininger.github.io/traitors-draft/" },
      { label: "Code on GitHub", href: "https://github.com/naomi-meininger/traitors-draft" },
    ],
    status: "In progress",
  },
  {
    id: "greenroom",
    group: "usc",
    title: "greenroom",
    short: "Booking and venue intelligence for independent booking agents: plan, book and price every show in one place.",
    skills: ["Product strategy", "User personas", "Market sizing", "Competitive analysis", "Pricing strategy", "Financial modeling", "Business Model Canvas", "Product roadmaps", "Prototyping", "Canva", "Claude", "HTML", "CSS", "JavaScript"],
    meta: ["Fall 2026", "Final project, IDSN 599: Product Management for Challenge-Based Innovation", "Team project"],
    topics: ["Product", "Web apps"],
    body: [
      "A startup pitch for booking and venue intelligence for independent booking agents, who juggle holds, offers and contracts across as many as five disconnected tools. greenroom puts every step of a booking in one place: plan the route by fan demand, hold the date, price crew, gear and travel before saying yes, manage the contract, and learn from ticket pace and merch after the show.",
      "We built it from a problem statement, a customer persona and a design brief, then sized the market ($1.1B total, $6.43M reachable in our first three years), mapped the competition, set two-sided pricing ($75 a month per booker team, $39 per artist), and modeled a $1.8M seed round that turns profitable in 2028. The live demo walks a booking agent through a tour with sample data.",
    ],
    links: [
      { label: "Read the case study", href: "masters.html#greenroom", internal: true },
      { label: "Try the live demo", href: "https://naomi-meininger.github.io/greenroom-demo/" },
      { label: "Read the presentation (PDF)", href: "greenroom-deck.pdf" },
    ],
  },
  {
    id: "ecotein",
    group: "usc",
    title: "Ecotein",
    short: "A startup pitch for protein powder made from plastic waste. I presented the financials.",
    skills: ["Market sizing", "Competitive analysis", "Financial modeling", "Figma", "Canva"],
    meta: ["Fall 2026", "IDSN 599: Product Management for Challenge-Based Innovation", "Team of five"],
    topics: ["Product"],
    body: [
      "A startup pitch for protein powder made by feeding microbes broken-down plastic, sold first to fish-feed mills in Singapore. I presented our financials and worked on the value proposition.",
    ],
    links: [{ label: "Read the case study", href: "masters.html#ecotein", internal: true }],
  },
  {
    id: "alarm",
    group: "tufts",
    title: "Alarm.py",
    short: "A network incident detector that flags scans, vulnerabilities and credential leaks.",
    skills: ["Python", "Scapy"],
    meta: ["Spring 2024", "Network security", "Python, Scapy"],
    topics: ["Security"],
    body: [
      "A network incident detection tool. Point it at a live network stream or a set of PCAP files and it flags likely scans, vulnerabilities and credential leaks as they appear.",
    ],
    terminal: {
      label: "Sample output from Alarm.py showing detected FIN scans, Nikto scans and HTTP credentials",
      lines: [
        { kind: "warn", text: "WARNING: No IPv4 address found on en1 !" },
        { text: "ALERT #1: FIN Scan is detected from 172.19.47.252 (TCP)" },
        { text: "ALERT #2: FIN Scan is detected from 172.19.47.252 (TCP)" },
        { kind: "dim", text: "..." },
        { text: "ALERT #11: Nikto Scan is detected from 10.151.31.252 (TCP port 80)" },
        { kind: "dim", text: "..." },
        { text: "ALERT #29: HTTP credentials is detected from 10.144.31.242 (Username: redacted, Password: redacted)" },
      ],
    },
    links: [{ label: "Code on GitHub", href: "https://github.com/naomi-meininger/alarm" }],
  },
  {
    id: "end-game-simulator",
    group: "tufts",
    title: "End Game Simulator",
    short: "Tests end-of-game strategies to find a team's best chance of winning.",
    skills: [],
    meta: ["Spring 2024", "Sports Analytics", "With Rohun Nanda, Mehr Dewan and Matt Feinberg"],
    topics: ["Data & modeling"],
    body: [
      "A simulator that tests end-of-game strategies so a team can see which one gives it the best chance of winning.",
    ],
    links: [
      { label: "Class presentation", href: "https://docs.google.com/presentation/d/12SW0c7auWC1h2tl860GD3fyzBPeXcb_hSZoyhimoaWU/edit?usp=sharing" },
      { label: "Code on GitHub", href: "https://github.com/RohunNanda/CS152-FinalProject" },
    ],
  },
  {
    id: "theta-budget-tracker",
    group: "personal",
    title: "Theta Budget Tracker",
    short: "A Flask site that gave my sorority's board live access to the budget.",
    skills: ["Python", "Flask", "Selenium", "JavaScript", "jQuery", "HTML", "CSS", "Heroku"],
    meta: ["Kappa Alpha Theta", "Python, Flask, Selenium"],
    topics: ["Web apps"],
    body: [
      "As VP of Finance for my sorority, I was the only person who could see the budget, so every board member had to ask me before planning an event. I built a Flask site, hosted on Heroku, that uses Selenium to pull the budget from my account so they could check their own numbers.",
    ],
    links: [{ label: "Code on GitHub", href: "https://github.com/naomi-meininger/theta-budget-website" }],
    status: "No longer hosted",
  },
  {
    id: "theta-tracker",
    group: "personal",
    title: "Theta Tracker",
    short: "Lets sorority members check their own attendance points privately.",
    skills: ["Heroku"],
    meta: ["Kappa Alpha Theta"],
    topics: ["Web apps"],
    body: [
      "Members earn points for optional events and lose them for unexcused absences, and you need zero or more to attend events like formal. Points are private, so a shared spreadsheet wasn't an option, and members had to ask an officer for their total.",
      "Theta Tracker gives each member a private login to check their points and dues, and shows when each was last updated.",
    ],
    links: [{ label: "Code on GitHub", href: "https://github.com/naomi-meininger/theta_tracker" }],
    status: "No longer hosted",
  },
  {
    id: "e4u",
    group: "tufts",
    title: "E4U: Exercise for You",
    short: "A workout app: build a profile, search exercises and log workouts.",
    skills: ["MongoDB", "Heroku"],
    meta: ["Web Programming", "Team of four", "MongoDB"],
    topics: ["Web apps"],
    body: [
      "A workout app where you create a profile, search an exercise API, log workouts, and view, edit or delete past ones.",
    ],
    links: [{ label: "Open the app", href: "https://inspiredbyw3.herokuapp.com/" }],
  },
  {
    id: "image-compressor",
    group: "tufts",
    title: "Image compressor and decompressor",
    short: "Compresses images with a discrete cosine transform and bit packing.",
    skills: ["C"],
    meta: ["Fall 2022", "Machine Structure and Assembly-Language Programming", "With Stephen Chakoudian"],
    topics: ["Systems"],
    body: [
      "We compressed PPM images to a compact binary format using a discrete cosine transform and bit packing, then used bitwise operations to decompress them, averaging about 2% data loss.",
    ],
    figure: {
      src: compressionResults,
      width: 724,
      height: 836,
      alt: "Three test images shown before compression and after decompression, with error rates between 2.2% and 2.66%",
      caption: "Originals beside their decompressed versions.",
    },
    links: [],
  },
  {
    id: "music-and-math",
    group: "tufts",
    title: "Music and math",
    short: "Modeling how music evolves with graphs, regression and a neural network.",
    skills: [],
    meta: ["Spring 2022", "Mathematical Modeling", "With Scott Fullenbaum and Grace Hindermann"],
    topics: ["Data & modeling"],
    body: [
      "We modeled how music has evolved and what has influenced it, three ways: a directed graph of influence between artists, least squares regression on musical features over time, and a neural network that classifies songs by genre.",
    ],
    links: [
      { label: "Final paper (PDF)", href: publicFile("Final_Project_for_website.pdf") },
      { label: "Presentation and code", href: "https://docs.google.com/presentation/d/1qLlpuPIATkukZ-hbOyzz6mRWsLtxt2_uiusQCKGlU2s/edit?usp=sharing" },
    ],
  },
];

export const topics = ["Product", "XR", "Security", "Web apps", "Data & modeling", "Systems"];

// Sections on the Projects page, in display order. Each project's `group` picks one.
// `logo` shows a school's official logo in place of its name (a full URL or a file in public/logos/).
// Only use a logo the school allows for personal use: Tufts publishes its University Logo for that
// (brand.tufts.edu, never the seal); USC limits its marks to official university business, so USC
// gets its colors instead. `accent` and `accent2` color the rule under a heading.
export const groups = [
  { id: "usc", name: "USC", detail: "M.S. Integrated Design, Business, and Technology", accent: "#990000", accent2: "#FFCC00" },
  {
    id: "tufts",
    name: "Tufts University",
    detail: "B.S. Computer Science, minors in Mathematics and Theater",
    accent: "#3172AE",
    accent2: "#7AADE0",
  },
  { id: "personal", name: "Personal projects", detail: "Built on my own time" },
];
