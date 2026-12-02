// greenroom: the IDSN 599 final project (Team 2). Every figure comes from our final presentation.

export const demo = "https://naomi-meininger.github.io/greenroom-demo/";
export const deck = "greenroom-deck.pdf";
export const proForma = "https://docs.google.com/spreadsheets/d/1tttkzfKAgDtrZSktJhAzUoO28-QrJlrt/edit?usp=sharing&ouid=114783615606283939601&rtpof=true&sd=true";

export const problems = [
  { title: "Scattered", text: "Holds, offers, and contracts live across spreadsheets, inboxes, and separate tools, so details slip." },
  { title: "Blind", text: "Agents commit before they can see whether the room will fill or what the show will really cost." },
  { title: "Disconnected", text: "Gear, travel, merch, and settlement are pieced together after the show, if they're tracked at all." },
];

export const persona = {
  name: "Paige Turner",
  role: "Independent booking agent",
  facts: [
    ["Tools today", "Sheets, email threads, and Gigwell"],
    ["Roster", "15–30 touring artists of ranging popularity"],
    ["Paid", "10–15% of gross performance fees"],
  ],
  pains: ["Venue search is manual", "Dozens of date holds waiting on one promoter", "Details scattered across email, sheets, and calls"],
  goals: ["Build efficient tour routes", "Book rooms each artist can sell out", "Less admin, everything in one place"],
  quote: "Last month I missed a hold confirmation, lost the room, and had to eat the cost of rerouting the whole weekend.",
};

export const steps = [
  { title: "Plan", when: "12 weeks out", text: "Choose routes and rooms using fan demand and route optimization." },
  { title: "Hold", when: "10 weeks out", text: "Contact buyers and track holds, offers, and replies in one place." },
  { title: "Equip", when: "8 weeks out", text: "Price crew, backline, and travel before you say yes." },
  { title: "Manage", when: "6 weeks out", text: "Contracts, venues, crew, and payments in a single dashboard." },
  { title: "Learn", when: "The day after", text: "Attendance, ticket pace, merch, and venue feedback." },
];

export const screens = [
  { title: "Plan the tour", text: "Routes and rooms ranked by fan demand." },
  { title: "Check the deal", text: "Capacity, how fast the room sells out, and your net." },
  { title: "Carry the show pass", text: "Times, terms, and take-home for show day." },
];

export const market = [
  { key: "TAM", value: "$1.1B", label: "Total addressable market", text: "200,000 bookers (venues, managers, and agents outside Ticketmaster and Live Nation) at $900 a year, plus 2 million independent artists at $468 a year." },
  { key: "SAM", value: "$223M", label: "Serviceable market", text: "40,000 bookers and 400,000 artists in North America and Europe, at the same prices." },
  { key: "SOM", value: "$6.43M", label: "Our first 36 months", text: "Four founders each sign about two booker teams a week: 1,152 teams at $900 a year, plus 10 artists per team (11,520) at $468 a year." },
];

export const features = ["Built for", "Holds and contracts", "Venue search", "Deal data", "Gear and travel costs"];
export const competitors = [
  { name: "greenroom", price: "$75 per team / month", cells: ["Indie agents", "yes", "yes", "yes", "yes"], us: true },
  { name: "Gigwell", price: "$99 per user / month", cells: ["Agency paperwork", "yes", "yes", "partly", "partly"] },
  { name: "Prism.fm", price: "Price not published", cells: ["Venues + promoters", "yes", "no", "yes", "no"] },
  { name: "Master Tour", price: "$64.99 / month", cells: ["Tour logistics", "no", "yes", "no", "partly"] },
];

export const landscape = [
  { name: "Data for venues", tools: "Prism.fm, Pollstar Pro", text: "They hold the demand data, but they're built for venues and promoters." },
  { name: "Paperwork for agents", tools: "Gigwell, SystemOne, and ABOSS", text: "Built for agents, but they only handle the paperwork." },
  { name: "The gap we own", tools: "greenroom", text: "Demand and deal data, built for independent agents.", us: true },
];

export const errc = [
  { verb: "Eliminate", text: "Copy-pasting between spreadsheets" },
  { verb: "Reduce", text: "Hours of setup per booking" },
  { verb: "Raise", text: "Venue history and past deal terms" },
  { verb: "Create", text: "Upfront show costs and a shared deal network" },
];

export const pricing = [
  { name: "Booker license", price: "$75", per: "per team / month", who: "For agents, managers, and venue buyers who book shows", items: ["Venue and buyer database", "Route and cost planning", "Holds, offers, and contracts"], us: true },
  { name: "Independent artist", price: "$39", per: "per artist / month", who: "About 10 artists join for every booker team", items: ["Tour calendar and day sheets", "Real take-home per show", "Ticket pace and merch"] },
  { name: "Insights add-on", price: "+$15", per: "per team / month", who: "Optional; we assume 25% of bookers add it", items: ["Listener demand by city", "Sell-through forecast", "Venue fit scoring"] },
];

// $ millions, from our pro forma.
export const financials = [
  { year: "FY2027", revenue: 0.27, ebitda: -0.67 },
  { year: "FY2028", revenue: 2.06, ebitda: 0.76 },
  { year: "FY2029", revenue: 3.92, ebitda: 1.84 },
  { year: "FY2030", revenue: 5.61, ebitda: 2.79 },
  { year: "FY2031", revenue: 7.14, ebitda: 3.52 },
];

export const funds = [
  { label: "Build the product", share: 80, amount: "$1.45M", items: [["2 engineers", "$794K"], ["Data scientist", "$351K"], ["Product designer", "$304K"]] },
  { label: "Win customers", share: 18, amount: "$0.32M", items: [["Partnerships lead", "$242K"], ["Advertising", "$73K"]] },
  { label: "Setup and reserve", share: 2, amount: "$36K", items: [["Incorporation", "$0.5K"], ["Registered agent", "$0.1K"], ["Reserve", "$36K"]] },
];

export const roadmap = [
  { when: "Now", title: "Centralize the workflow", items: ["Plan and route", "Venue and buyer search", "Holds, offers, and contracts", "Agent workspace for every artist"] },
  { when: "Next", title: "Build venue intelligence", items: ["Crew, gear, and travel pricing", "Live ticket pace", "Merch tracking", "Settlement reports"] },
  { when: "Later", title: "Grow through the network", items: ["Insights: listener demand and forecast", "Venue and promoter portal", "Venue ratings network", "Integrations for crew and travel"] },
];

export const process = [
  { title: "Problem statement", text: "Pick a focus area, define the problem, name who it affects, and set impact goals." },
  { title: "Personas", text: "Define the user, build empathy maps, and list needs and pains. The result: Paige Turner." },
  { title: "Design brief", text: "Map the landscape, size up competitors, and write the brief." },
];
