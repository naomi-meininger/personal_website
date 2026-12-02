import { useEffect, useRef, useState } from "react";

// Shared building blocks for the collapsible project case studies on the Master's Program page.
// They reuse the Ecotein case study's layout and styles; each project sets its own colors with a
// `case-<name>` theme class (see styles.css), which overrides the --eco-* color variables.

// Linked highlighting: hover with a mouse, or tap on touch screens (tap again to clear).
// Everything a highlight reveals is also in the visible text, so it's an enhancement only.
export function useHot() {
  const [hot, setHot] = useState(null);
  const pointer = useRef(null);
  const bind = (key) => ({
    onPointerEnter: (e) => { if (e.pointerType === "mouse") setHot(key); },
    onPointerLeave: (e) => { if (e.pointerType === "mouse") setHot(null); },
    onPointerDown: (e) => { pointer.current = e.pointerType; },
    onClick: () => {
      const mouse = pointer.current === "mouse";
      pointer.current = null;
      setHot((h) => (mouse || h !== key ? key : null));
    },
  });
  const cls = (key) => (hot === null ? "" : hot === key ? " is-hot" : " is-cold");
  return { hot, setHot, bind, cls };
}

export function Section({ id, title, mine, children, tone }) {
  return (
    <section className={`eco-section${tone ? ` eco-${tone}` : ""}`} aria-labelledby={id}>
      <div className="eco-inner eco-split">
        <div className="eco-head reveal">
          <h3 id={id}>{title}</h3>
          {mine && <span className="eco-mine">{mine}</span>}
        </div>
        <div className="eco-body">{children}</div>
      </div>
    </section>
  );
}

// A collapsible project: a summary row that opens into the full case study.
// A link to the case study's id or any id in `innerIds` (e.g. masters.html#greenroom) opens it.
export function CaseFrame({ id, theme, label, mini, kicker, title, desc, innerIds, children }) {
  const ids = [id, ...innerIds];
  const hashOpens = () => ids.includes(decodeURIComponent(window.location.hash.slice(1)));
  const [open, setOpen] = useState(hashOpens);
  const toggleRef = useRef(null);
  const bodyId = `${id}-body`;

  useEffect(() => {
    const go = () => requestAnimationFrame(() => document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView());
    const onHash = () => { if (hashOpens()) { setOpen(true); go(); } };
    if (hashOpens()) go();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => {
      toggleRef.current?.focus({ preventScroll: true });
      toggleRef.current?.closest(".ecotein")?.scrollIntoView({ block: "start" });
    });
  };

  return (
    <div className={`eco-frame-wrap case-${theme}${open ? " is-open" : ""}`}>
      <article id={id} className={`ecotein${open ? " is-open" : ""}`} aria-label={label}>
        <button ref={toggleRef} type="button" className="eco-summary" aria-expanded={open} aria-controls={bodyId}
          onClick={() => (open ? close() : setOpen(true))}>
          <span className="eco-mini" aria-hidden="true">{mini}</span>
          <span className="eco-summary-text">
            <span className="eco-summary-kicker">{kicker}</span>
            <strong>{title}</strong>
            <span className="eco-summary-desc">{desc}</span>
          </span>
          <span className="eco-summary-action">
            <span className="chev" aria-hidden="true"></span>
            {open ? "Hide" : "Open"}
          </span>
        </button>
        <div id={bodyId} hidden={!open}>
          {children}
          <button type="button" className="eco-toggle eco-toggle-end" aria-controls={bodyId} onClick={close}>
            <span className="chev up" aria-hidden="true"></span>
            <span className="eco-toggle-label">Hide the case study</span>
          </button>
        </div>
      </article>
    </div>
  );
}

const millions = (v) => `${v < 0 ? "−" : ""}$${Math.abs(v).toFixed(2)}M`;

function yearNote(f, prev) {
  if (f.ebitda > 0 && (!prev || prev.ebitda <= 0)) return "First profitable year";
  if (prev && prev.revenue > 0) {
    const growth = f.revenue / prev.revenue;
    return `Revenue ${growth >= 2 ? `${growth.toFixed(1)}×` : `up ${Math.round((growth - 1) * 100)}%`} on ${prev.year}`;
  }
  return "First year of sales";
}

// Revenue and EBITDA bars by year, with a hover, tap or keyboard card for each year.
export function FinancialChart({ data }) {
  const top = Math.max(...data.map((d) => Math.max(d.revenue, d.ebitda)));
  const bottom = Math.min(0, ...data.map((d) => d.ebitda));
  const k = 210 / (top - bottom), zeroY = 36 + top * k, groupW = 124, barW = 36, viewW = 640;
  const [active, setActive] = useState(null);
  const pointerType = useRef(null);
  const f = active === null ? null : data[active];
  return (
    <div className="chart-scroll">
      <div className="fin-wrap" onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}>
        <svg className={`fin-chart${active !== null ? " has-active" : ""}`} viewBox={`0 0 ${viewW} 290`} role="group"
          aria-label="Revenue and EBITDA by year, in millions of dollars. Focus a year for details.">
          <line x1="0" x2={viewW} y1={zeroY} y2={zeroY} className="axis" />
          {data.map((row, i) => {
            const x = 20 + i * groupW;
            const bar = (v, dx, cls) => {
              const h = Math.max(Math.abs(v) * k, 1.5);
              const y = v >= 0 ? zeroY - h : zeroY;
              const ly = v >= 0 ? y - 8 : y + h + 16;
              return (
                <g className={cls}>
                  <rect x={x + dx} y={y} width={barW} height={h} rx="3" />
                  <text x={x + dx + barW / 2} y={ly} textAnchor="middle">{v.toFixed(2).replace("-", "−")}</text>
                </g>
              );
            };
            return (
              <g key={row.year} className={`fin-year${active === i ? " is-active" : ""}`} tabIndex={0} role="button"
                aria-pressed={active === i}
                aria-label={`${row.year}: revenue ${millions(row.revenue)}, EBITDA ${millions(row.ebitda)}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onPointerDown={(e) => { pointerType.current = e.pointerType; }}
                onClick={() => {
                  const viaMouse = pointerType.current === "mouse";
                  pointerType.current = null;
                  setActive(viaMouse || active !== i ? i : null);
                }}
                onFocus={() => { if (!pointerType.current) setActive(i); }}
                onBlur={() => setActive(null)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") { setActive(null); e.currentTarget.blur(); }
                  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(active === i ? null : i); }
                }}>
                <rect className="hit" x={x - 14} y="0" width={groupW - 8} height="290" />
                {bar(row.revenue, 0, "rev")}
                {bar(row.ebitda, barW + 8, "ebitda")}
                <text x={x + barW + 4} y="280" textAnchor="middle" className="year">{row.year}</text>
              </g>
            );
          })}
        </svg>
        {f && (
          <div className={`fin-tip${active >= 3 ? " left" : ""}`}
            style={{ left: `${((20 + active * groupW + (active >= 3 ? -14 : barW * 2 + 22)) / viewW) * 100}%` }} aria-hidden="true">
            <p className="fin-tip-year">{f.year}</p>
            <p><span className="key rev"></span>Revenue <b>{millions(f.revenue)}</b></p>
            <p><span className="key ebitda"></span>EBITDA <b>{millions(f.ebitda)}</b></p>
            <p className="fin-tip-note">{yearNote(f, data[active - 1])}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// TAM / SAM / SOM as nested circles, linked to the list beside them.
export function MarketSize({ market }) {
  const { bind, cls, hot } = useHot();
  return (
    <div className={`tam reveal${hot ? " has-hot" : ""}`}>
      <div className="tam-circles" aria-hidden="true">
        {market.map((m) => (
          <div key={m.key} className={`c-${m.key.toLowerCase()}${cls(m.key)}`} {...bind(m.key)}><span>{m.key}</span></div>
        ))}
      </div>
      <dl className="tam-list">
        {market.map((m) => (
          <div key={m.key} className={cls(m.key).trim()} {...bind(m.key)}>
            <dt><span className="tam-key">{m.key}</span> {m.value}</dt>
            <dd><span className="tam-label">{m.label}.</span> {m.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
