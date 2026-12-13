import { ExternalLink } from "./Layout.jsx";
import ProjectMark from "./ProjectMark.jsx";
import { CaseFrame, Section, useHot } from "./CaseStudy.jsx";
import { publicFile } from "../data/links.js";
import {
  demo, deck, stats, statSource, terms, pains, painSource, features, throughline, challenges, team,
  journal, role, flow, device, decision, palette, moments, takeaways,
} from "../data/understudy.js";

const deckPdf = publicFile(deck);

// A top-down stage. Each feature lights up its own part of the drawing.
function Stage({ hot, bind, cls }) {
  const part = (id) => `st-part${cls(id)}`;
  return (
    <svg className={`us-stage${hot ? " has-hot" : ""}`} viewBox="0 0 400 260" role="img"
      aria-label="A top-down stage: gold marks on the floor, a hologram scene partner, a quick-change clock in the wings, and a dashed boundary around the play area.">
      <rect x="10" y="10" width="380" height="240" rx="10" className="st-floor" />
      <g className={part("bounds")} {...bind("bounds")}>
        <rect x="28" y="28" width="344" height="204" rx="8" className="st-bounds" />
        <text x="200" y="226" textAnchor="middle" className="st-label st-warn">OUT OF BOUNDS</text>
      </g>
      <g className={part("marks")} {...bind("marks")}>
        {[[110, 170], [200, 120], [290, 175]].map(([x, y], i) => (
          <g key={i}><circle cx={x} cy={y} r="22" className="st-halo" /><circle cx={x} cy={y} r="9" className="st-mark" /></g>
        ))}
      </g>
      <g className={part("partner")} {...bind("partner")}>
        <circle cx="250" cy="82" r="13" className="st-holo" />
        <path d="M232 118c0-12 8-20 18-20s18 8 18 20z" className="st-holo" />
        <rect x="270" y="52" width="76" height="24" rx="12" className="st-bubble" />
        <text x="308" y="68" textAnchor="middle" className="st-bubble-text">Line?</text>
      </g>
      <g className={part("clock")} {...bind("clock")}>
        <circle cx="64" cy="74" r="22" className="st-clock" />
        <path d="M64 60v14l9 6" className="st-hand" />
        <text x="64" y="112" textAnchor="middle" className="st-label">0:15</text>
      </g>
    </svg>
  );
}

function Product() {
  const { hot, bind, cls } = useHot();
  return (
    <div className="us-product reveal">
      <Stage hot={hot} bind={bind} cls={cls} />
      <ol className={`us-features${hot ? " has-hot" : ""}`}>
        {features.map((f) => (
          <li key={f.id} className={cls(f.id).trim()} {...bind(f.id)}>
            <span className="us-tech">{f.tech}</span>
            <strong>{f.title}</strong>
            <span>{f.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const innerIds = ["us-role", "us-market", "us-problem", "us-product", "us-throughline", "us-design", "us-moments", "us-challenges", "us-takeaways", "us-team"];

export default function Understudy() {
  return (
    <CaseFrame
      id="understudy"
      theme="understudy"
      label="Understudy, the IDSN 538 final project"
      mini={<ProjectMark id="understudy" />}
      kicker="Final project, with Yasmin Aref"
      title="Understudy: rehearse the put-in before you get there"
      desc="An AR rehearsal partner built in Spline. My role, the problem, the product, the design, how it came together, and my journal."
      innerIds={innerIds}
    >
      <header className="eco-hero">
        <div className="eco-inner eco-hero-inner">
          <div className="reveal">
            <p className="eco-course">Final project, with Yasmin Aref</p>
            <h2 className="eco-wordmark us-wordmark">Understudy</h2>
            <p className="eco-tagline">Rehearse the put-in before you get there.</p>
            <p className="eco-lede">
              An AR rehearsal partner: understudies and swings rehearse a show's real blocking on a virtual stage, with a
              hologram scene partner, on their own time.
            </p>
            <div className="actions">
              <ExternalLink className="button eco-button" href={demo}>Open the Spline demo</ExternalLink>
              <ExternalLink className="text-link" href={deckPdf}>View the presentation (PDF)</ExternalLink>
              <ExternalLink className="text-link" href={journal}>Read my journal</ExternalLink>
            </div>
          </div>
          <svg className="us-hero-marks" viewBox="0 0 300 200" aria-hidden="true">
            {[[70, 150], [150, 90], [235, 140]].map(([x, y], i) => (
              <g key={i} style={{ animationDelay: `${i * 0.6}s` }} className="us-glow">
                <ellipse cx={x} cy={y} rx="44" ry="16" className="us-glow-halo" />
                <ellipse cx={x} cy={y} rx="18" ry="6" className="us-glow-mark" />
              </g>
            ))}
          </svg>
        </div>
      </header>

      <Section id="us-role" title="My role" tone="role">
        <ul className="eco-list reveal">{role.map((r) => <li key={r.slice(0, 20)}>{r}</li>)}</ul>
      </Section>

      <Section id="us-market" title="The market">
        <p className="eco-statement reveal">A record-setting industry, still rehearsing the analog way.</p>
        <div className="impact">
          {stats.map((s) => (
            <div key={s.figure} className="reveal"><p className="eco-figure">{s.figure}</p><p>{s.text}</p></div>
          ))}
        </div>
        <p className="eco-source reveal">{statSource}</p>
      </Section>

      <Section id="us-problem" title="The problem" tone="role">
        <p className="eco-statement reveal">A swing learns the lines alone. The blocking needs the whole company.</p>
        <dl className="us-terms reveal">
          {terms.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <div className="gr-three">
          {pains.map((p, i) => (
            <div key={p.title} className="reveal">
              <p className="gr-count">0{i + 1}</p>
              <p className="gr-three-title">{p.title}</p>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
        <p className="eco-source reveal">{painSource}</p>
      </Section>

      <Section id="us-product" title="The product" tone="night">
        <p className="eco-statement reveal">
          A rehearsal partner in AR, built in Spline, in first- and third-person views. Hover or tap a feature to find it on stage.
        </p>
        <Product />
        <p className="reveal">
          <ExternalLink className="button eco-button" href={demo}>Open the Spline demo</ExternalLink>
        </p>
      </Section>

      <Section id="us-throughline" title="A session, start to finish">
        <ol className="eco-steps reveal">
          {throughline.map((s) => <li key={s.title}><strong>{s.title}</strong><span>{s.text}</span></li>)}
        </ol>
      </Section>

      <Section id="us-design" title="Designing the experience">
        <p className="eco-statement reveal">In the full app, every stage ends in a reward, building to “put-in ready.”</p>
        <ol className="us-flow reveal">
          {flow.map((f, i) => (
            <li key={f.title}>
              <span className="gr-step-num">{i + 1}</span>
              <strong>{f.title}</strong>
              <span>{f.text}</span>
              <span className="us-reward">★ {f.reward}</span>
            </li>
          ))}
        </ol>
        <h4 className="reveal">The device</h4>
        <p className="reveal">{device}</p>
        <h4 className="reveal">The hardest decision</h4>
        <p className="reveal">{decision}</p>
        <h4 className="reveal">The palette</h4>
        <ul className="us-palette reveal">
          {palette.map((c) => (
            <li key={c.hex}>
              <span className="us-swatch" style={{ background: c.hex }} aria-hidden="true"></span>
              <strong>{c.name}</strong>
              <span className="us-hex">{c.hex}</span>
              <span className="muted">{c.use}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="us-moments" title="How it came together">
        <ol className="us-moments reveal">
          {moments.map((m) => (
            <li key={m.when}>
              <span className="us-when">{m.when}</span>
              <strong>{m.title}</strong>
              <span>{m.text}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="us-challenges" title="What was hard">
        <ul className="eco-list reveal">{challenges.map((c) => <li key={c}>{c}</li>)}</ul>
        <p className="eco-statement reveal">Production should be the last step, not the first.</p>
        <p className="eco-note reveal">Today a swing's first full run is often in front of a paying audience. With Understudy, the put-in becomes a final check, not a first attempt.</p>
      </Section>

      <Section id="us-takeaways" title="What I take with me" tone="night">
        <ul className="eco-list reveal">{takeaways.map((t) => <li key={t.slice(0, 20)}>{t}</li>)}</ul>
        <p className="reveal"><ExternalLink className="button eco-button" href={journal}>Read my full journal</ExternalLink></p>
        <p className="eco-note reveal">My personal journal for IDSN 538: background, research, design, build, key moments, and references.</p>
      </Section>

      <Section id="us-team" title="The team">
        <ul className="team reveal">
          {team.map((m) => (
            <li key={m.name} className={m.me ? "me" : ""}>
              <span className="initials" aria-hidden="true">{m.name.split(" ").map((w) => w[0]).join("")}</span>
              <strong>{m.name}</strong>
            </li>
          ))}
        </ul>
      </Section>
    </CaseFrame>
  );
}
