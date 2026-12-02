// Understudy: the IDSN 538 final project, with Yasmin Aref. Every figure comes from our final pitch.

export const demo = "https://my.spline.design/mixamokatespecsgenericmrheadsetsittingstandingoptimize-GKu2mqqmZARtfAenFhdhfkTM/";
export const deck = "understudy-deck.pdf";

export const stats = [
  { figure: "$1.91B", text: "Broadway grosses in the 2025–26 season" },
  { figure: "51,000+", text: "Equity actors and stage managers" },
  { figure: "24%+", text: "Increase in box office sales, 2024 to 2025" },
];
export const statSource = "Sources: The Broadway League via BroadwayWorld (May 2026); Actors' Equity Association; BroadwayWorld.";

export const terms = [
  ["Put-in", "A full-cast run so a replacement can practice the show before going on."],
  ["Blocking", "An actor's timed movements around the stage."],
  ["Track", "One actor's path through the whole show."],
  ["Quick change", "A rapid costume swap between scenes."],
];

export const pains = [
  { title: "Costly", text: "A put-in pulls in cast, crew, and stage time for one replacement." },
  { title: "Stretched", text: "An understudy can cover 5 to 15 tracks, with little stage time for each." },
  { title: "Risky", text: "Many first full runs happen live, in front of a paying audience." },
];
export const painSource = "Sources: BroadwayWorld, “Understudies vs Swings vs Standbys”; Playbill, “The Surreal Life of a Broadway Swing.”";

// The four features, each tied to a spot on the stage diagram.
export const features = [
  { id: "marks", tech: "Anchoring", title: "Glowing marks", text: "Gold halos show where to stand and when." },
  { id: "partner", tech: "Event-based", title: "Hologram scene partner", text: "She says her line and the scene holds until you answer. Stuck? Ask for the line." },
  { id: "clock", tech: "Event-based", title: "Quick-change clock", text: "A five-second warning, fifteen seconds to change, then back on in a new look." },
  { id: "bounds", tech: "Colliders", title: "Play-area alerts", text: "CAREFUL and OUT OF BOUNDS warnings keep you inside your rehearsal space." },
];

export const throughline = [
  { title: "Transition", text: "Open the demo and step onto the empty stage." },
  { title: "Onboarding", text: "One step at a time: press C to enter rehearsal mode, the gold marks glow, and your scene partner joins." },
  { title: "Doing", text: "Hit your marks, say your lines, and beat the quick-change clock, while alerts guard the edges." },
  { title: "Completion", text: "Finish the scenes you need to feel ready for the put-in." },
];

export const challenges = [
  "Making the cameras feel intuitive and natural, in both first- and third-person views",
  "Designing an onboarding that teaches one thing at a time",
  "Managing scope and expectations",
];

export const team = [
  { name: "Naomi Meininger", me: true },
  { name: "Yasmin Aref" },
];
