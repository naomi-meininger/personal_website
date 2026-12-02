import { ExternalLink } from "./Layout.jsx";
import ProjectMark from "./ProjectMark.jsx";
import { CaseFrame, Section, FinancialChart, MarketSize, useHot } from "./CaseStudy.jsx";
import { publicFile } from "../data/links.js";
import {
  demo, deck, proForma, problems, persona, steps, screens, market, features, competitors, landscape, errc,
  pricing, financials, funds, roadmap, process,
} from "../data/greenroom.js";

const deckPdf = publicFile(deck);

// greenroom's ticket mark, drawn large for the banner.
function Ticket() {
  return (
    <div className="gr-ticket" aria-hidden="true">
      <p className="gr-ticket-top">ADMIT ONE · NO. 0001</p>
      <p className="gr-ticket-title">Final presentation</p>
      <p className="gr-ticket-sub">Team 2 · IDSN 599</p>
      <div className="gr-ticket-barcode"></div>
    </div>
  );
}

// The five steps of a booking on a timeline from 12 weeks out to the day after the show.
function Timeline() {
  const { bind, cls, hot } = useHot();
  const shown = steps.find((s) => s.title === hot);
  return (
    <div className="reveal">
      <ol className={`gr-timeline${hot ? " has-hot" : ""}`}>
        {steps.map((s, i) => (
          <li key={s.title} className={cls(s.title).trim()} {...bind(s.title)}>
            <span className="gr-step-num">{i + 1}</span>
            <strong>{s.title}</strong>
            <span className="gr-step-when">{s.when}</span>
            <span className="gr-step-text">{s.text}</span>
          </li>
        ))}
      </ol>
      <p className="readout muted" aria-hidden="true">
        {shown ? <><strong>{shown.title}, {shown.when.toLowerCase()}:</strong> {shown.text}</> : "Hover or tap a step."}
      </p>
    </div>
  );
}

const mark = { yes: "✓", partly: "Partly", no: "✕" };
const markLabel = { yes: "Yes", partly: "Partly", no: "Not found" };

function Competition() {
  const { bind, cls, hot } = useHot();
  const shown = competitors.find((c) => c.name === hot);
  return (
    <>
      <div className="table-scroll reveal">
        <table className={`eco-table gr-table${hot ? " has-hot" : ""}`}>
          <caption>Only greenroom prices the whole show for independent agents</caption>
          <thead>
            <tr><th scope="col"><span className="visually-hidden">Product</span></th><th scope="col">Price</th>{features.map((f) => <th key={f} scope="col">{f}</th>)}</tr>
          </thead>
          <tbody>
            {competitors.map((c) => (
              <tr key={c.name} className={`${c.us ? "us" : ""}${cls(c.name)}`} {...bind(c.name)}>
                <th scope="row">{c.name}</th>
                <td>{c.price}</td>
                {c.cells.map((v, i) => i === 0
                  ? <td key={i}>{v}</td>
                  : <td key={i} className={v === "no" ? "no" : v === "yes" ? "yes" : ""}><span aria-hidden="true">{mark[v]}</span><span className="visually-hidden">{markLabel[v]}</span></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="eco-note readout" aria-hidden="true">
        {shown && !shown.us
          ? `${shown.name}: ${shown.cells[0].toLowerCase()}, ${shown.price.toLowerCase()}. Covers ${shown.cells.slice(1).filter((v) => v === "yes").length} of the four jobs fully.`
          : "✓ yes · ✕ not found on the company's published pages, November 2026. Gigwell's price is per user. Hover or tap a row."}
      </p>

      <h4 className="reveal">The gap we own</h4>
      <div className="gr-quads reveal">
        {landscape.map((q) => (
          <div key={q.name} className={q.us ? "us" : ""}>
            <p className="gr-quad-name">{q.name}</p>
            <p className="gr-quad-tools">{q.tools}</p>
            <p>{q.text}</p>
          </div>
        ))}
      </div>

      <h4 className="reveal">Where we win</h4>
      <div className="gr-errc reveal">
        {errc.map((e) => <div key={e.verb}><p className="gr-errc-verb">{e.verb}</p><p>{e.text}</p></div>)}
      </div>
    </>
  );
}

function UseOfFunds() {
  const { bind, cls, hot } = useHot();
  const shown = funds.find((f) => f.label === hot) ?? funds[0];
  return (
    <div className="reveal">
      <div className={`stack gr-stack${hot ? " has-hot" : ""}`} role="img"
        aria-label={`The $1.8M seed round: ${funds.map((f) => `${f.label} ${f.share}%, ${f.amount}`).join("; ")}.`}>
        {funds.map((f, i) => (
          <span key={f.label} className={`${i === 0 ? "us" : ""}${cls(f.label)}`} style={{ width: `${Math.max(f.share, 4)}%` }} {...bind(f.label)}>
            <b>{f.share}%</b>
          </span>
        ))}
      </div>
      <div className="gr-funds">
        {funds.map((f) => (
          <div key={f.label} className={`${cls(f.label).trim()}${f === shown ? " is-shown" : ""}`} {...bind(f.label)}>
            <p className="gr-funds-head"><strong>{f.label}</strong> <b>{f.amount}</b></p>
            <ul>{f.items.map(([k, v]) => <li key={k}>{k}<span>{v}</span></li>)}</ul>
          </div>
        ))}
      </div>
      <p className="eco-note">
        Totals cover 24 months, the median time from seed to Series A, with benefits and payroll taxes.{" "}
        <ExternalLink href={proForma}>Full pro forma (Google Sheets)</ExternalLink>
      </p>
    </div>
  );
}

const innerIds = ["gr-problem", "gr-customer", "gr-solution", "gr-demo", "gr-market", "gr-competition", "gr-pricing", "gr-financials", "gr-roadmap", "gr-process"];

export default function Greenroom() {
  return (
    <CaseFrame
      id="greenroom"
      theme="greenroom"
      label="greenroom, the IDSN 599 final project"
      mini={<ProjectMark id="greenroom" />}
      kicker="Final project, Team 2"
      title="greenroom: from first hold to last encore"
      desc="A startup pitch for booking and venue intelligence. The problem, the customer, a live demo, the market, competition, pricing, and financials."
      innerIds={innerIds}
    >
      <header className="eco-hero">
        <div className="eco-inner eco-hero-inner">
          <div className="reveal">
            <p className="eco-course">Final project, Team 2</p>
            <h2 className="eco-wordmark gr-wordmark">greenroom</h2>
            <p className="eco-tagline gr-tagline">From first hold to last encore.</p>
            <p className="eco-lede">
              Booking and venue intelligence for independent booking agents and the artists they represent: plan, book,
              and price every show in one place.
            </p>
            <div className="actions">
              <ExternalLink className="button eco-button" href={demo}>Try the live demo</ExternalLink>
              <ExternalLink className="text-link" href={deckPdf}>View the presentation (PDF)</ExternalLink>
            </div>
          </div>
          <Ticket />
        </div>
      </header>

      <Section id="gr-problem" title="The problem">
        <p className="eco-statement reveal">Independent booking agents run their business across as many as five disconnected systems.</p>
        <div className="gr-three">
          {problems.map((p, i) => (
            <div key={p.title} className="reveal">
              <p className="gr-count">0{i + 1}</p>
              <p className="gr-three-title">{p.title}</p>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
        <div className="gr-callout reveal">
          <p className="eco-figure">1 in 3</p>
          <p>independent agents can't accurately work out what each show earns or track it over time.</p>
          <p className="eco-source">Atlas Perk, 2026</p>
        </div>
      </Section>

      <Section id="gr-customer" title="Who it's for" tone="role">
        <div className="gr-persona reveal">
          <div className="gr-persona-id">
            <span className="initials" aria-hidden="true">PT</span>
            <div><strong>{persona.name}</strong><p className="muted">{persona.role}</p></div>
          </div>
          <dl className="spec">
            {persona.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <div className="eco-two">
            <div><h4>Pains</h4><ul className="eco-list">{persona.pains.map((p) => <li key={p}>{p}</li>)}</ul></div>
            <div><h4>Goals</h4><ul className="eco-list">{persona.goals.map((g) => <li key={g}>{g}</li>)}</ul></div>
          </div>
          <blockquote className="gr-quote">“{persona.quote}”</blockquote>
        </div>
        <p className="eco-note reveal">Paige came out of our empathy maps. She makes a commission on each show, so when something goes wrong, she eats the cost.</p>
      </Section>

      <Section id="gr-solution" title="The solution">
        <p className="eco-statement reveal">One platform for every step of a booking, so teams book smarter shows in less time.</p>
        <Timeline />
      </Section>

      <Section id="gr-demo" title="The demo" tone="night">
        <p className="eco-statement reveal">Plan the tour, check the deal, then carry the show pass: one app from routing to show day.</p>
        <div className="impact">
          {screens.map((s, i) => (
            <div key={s.title} className="reveal">
              <p className="eco-figure">{i + 1}</p>
              <p><strong>{s.title}.</strong> {s.text}</p>
            </div>
          ))}
        </div>
        <p className="reveal">
          <ExternalLink className="button eco-button" href={demo}>Try the live demo</ExternalLink>
        </p>
        <p className="eco-note reveal">Concept UI with sample data. The demo walks a booking agent through Plan, Contact and hold, Crew and travel, Manage, and Track.</p>
      </Section>

      <Section id="gr-market" title="Market size" tone="blue">
        <MarketSize market={market} />
        <p className="eco-note reveal">Circles not to scale. Based on our prices: $900 a year per booker team and $468 a year per artist.</p>
      </Section>

      <Section id="gr-competition" title="Competition">
        <Competition />
      </Section>

      <Section id="gr-pricing" title="Pricing">
        <p className="eco-statement reveal">Bookers pay for the license. Their artists join for less.</p>
        <div className="gr-prices">
          {pricing.map((p) => (
            <div key={p.name} className={`reveal${p.us ? " us" : ""}`}>
              <p className="gr-price-name">{p.name}</p>
              <p className="eco-figure">{p.price}</p>
              <p className="muted">{p.per}</p>
              <p>{p.who}</p>
              <ul className="eco-list">{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="eco-note reveal">
          $75 sits between Master Tour ($64.99) and Gigwell ($99 per user); $39 is about 20% under Gigwell's artist plan ($49). Artist
          plans are about 83% of revenue in our model, so artist sign-ups are the number to watch.
        </p>
      </Section>

      <Section id="gr-financials" title="Financials">
        <p className="eco-statement reveal">A six-month build, then profitable from January 2028: $3.5M EBITDA by FY2031 on a $1.8M seed.</p>
        <div className="reveal">
          <p className="legend"><span className="key rev"></span>Revenue <span className="key ebitda"></span>EBITDA <span className="muted">($ millions)</span></p>
          <FinancialChart data={financials} />
          <p className="eco-note">
            Four founders each sign about two booker teams a week, 10 artists join per team, 10% annual churn, and 80% gross
            margin. Our lowest cash point is $1.13M in December 2027, so we never need a second raise. By the end of FY2029: about
            850 booker teams, 8,500 artists, and $4.8M in annual recurring revenue.
          </p>
        </div>
        <h4 className="reveal">Raising $1.8M: every dollar builds the product or wins customers</h4>
        <UseOfFunds />
      </Section>

      <Section id="gr-roadmap" title="Roadmap" tone="night">
        <p className="eco-statement reveal">Own the booking workflow, then win on data.</p>
        <div className="impact">
          {roadmap.map((r) => (
            <div key={r.when} className="reveal">
              <p className="eco-figure">{r.when}</p>
              <p><strong>{r.title}</strong></p>
              <ul className="eco-list">{r.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="gr-process" title="How we worked">
        <ol className="eco-steps reveal">
          {process.map((s) => <li key={s.title}><strong>{s.title}</strong><span>{s.text}</span></li>)}
        </ol>
        <p className="eco-note reveal">
          Our ideas came from this process, not from AI. We used AI to build and check the pro forma, create the demo, find and
          cite market and pricing sources, and lay out the slides.
        </p>
      </Section>
    </CaseFrame>
  );
}
