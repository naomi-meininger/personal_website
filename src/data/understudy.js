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

// From my IDSN 538 journal (Google Doc, viewable by anyone with the link).
export const journal = "https://docs.google.com/document/d/1TufpZPZHJ5SsBEFlHdl_OHOM3mh15cSf1cw88w773IE/view";

export const role = [
  "The concept was mine: as a software engineer and a theatergoer who follows Broadway swings online, I noticed that most theater XR serves the audience, not the performers.",
  "Yasmin set up the first Spline scene, we built the interactions together, and I made most of the late changes, including the first-person view, while she was traveling.",
  "We presented on December 1: Yasmin led the presentation while I ran the demo live in Spline.",
];

// The full app's flow, from the journal. Each stage ends in a reward.
export const flow = [
  { title: "Stage setup", text: "Scan the room, pick the show and track.", reward: "The stage snaps into place on your floor" },
  { title: "Table read", text: "Scene partners read; you speak your lines.", reward: "A lines-accuracy score" },
  { title: "Blocking", text: "Walk each cue at your own pace.", reward: "Each mark turns green when you hit it on cue" },
  { title: "Full run", text: "Real time, with music and cues.", reward: "A ghost replay of your best run to beat" },
  { title: "Put-in ready", text: "Run the full track clean.", reward: "A checklist sent to the stage manager, and a curtain call" },
];

export const device = "Meta Quest 3 and 3S: passthrough, room scanning, and hand tracking at a price theater programs and touring companies can afford in numbers. The microphone checks lines, and spatial audio places each scene partner's voice where they stand.";

export const decision = "Our hardest design decision was how a user moves through the demo: one scene after another, or freely between them. We chose a hybrid. Everyone gets the same start and ending, so onboarding and completion feel seamless, and in between you can jump between rehearsal scenes, the way an actor moves between parts of a scene in a real rehearsal.";

export const palette = [
  { name: "Curtain red", hex: "#921F2B", use: "Curtains, valance, and seats" },
  { name: "Wall rust", hex: "#7B2B20", use: "Theater walls and proscenium" },
  { name: "Backdrop black", hex: "#131217", use: "Back wall of the stage" },
  { name: "Stage floor", hex: "#4B4535", use: "Stage floor" },
  { name: "Panel navy", hex: "#081A26", use: "Instruction panels and menus" },
  { name: "Panel cyan", hex: "#2F8499", use: "Panel borders and menu buttons" },
  { name: "Guide cyan", hex: "#4FDBFE", use: "The next-mark arrow and prompts" },
  { name: "Mark yellow", hex: "#FFF96A", use: "Spike marks and the glowing next mark" },
  { name: "Alert red", hex: "#A20E39", use: "The quick-change countdown" },
];

export const moments = [
  {
    when: "Weeks 1–2",
    title: "Ideation and design direction",
    text: "Laying out the first scene pushed me past the image in my head to what the product could become, and to applying the course concepts to an experience that felt seamless and intuitive. Spline took a lot of trial and error.",
  },
  {
    when: "Weeks 3–5",
    title: "Building in Spline",
    text: "Yasmin and I paired on my theater idea and built a three-scene demo. Our professor said it felt like a predetermined role-play game, so we reshaped the pitch to walk through each step. Getting the first-person view working was the turning point: once you saw the marks from the actor's eyes, it stopped looking like a game and felt like a rehearsal.",
  },
  {
    when: "Weeks 6–8",
    title: "Presenting the work",
    text: "Fitting the idea into seven minutes taught me to stay concise. A question from Steven of Specs, our industry guest, about whether production crews could use the app pushed me to think beyond the original concept.",
  },
];

export const takeaways = [
  "Before this course I thought of XR as a hardware and software problem. The hardest questions turned out to be about the person in the headset: where they're standing, what they can safely do, what they see first, and how much to show or hide.",
  "The biggest difficulty was holding back: a short demo and a seven-minute pitch forced us to choose what mattered most.",
  "Next, I want to talk to Broadway actors about it and rebuild it in an engine like Unity, so it runs on a Meta Quest with real room scanning, hand tracking, and voice input.",
];
