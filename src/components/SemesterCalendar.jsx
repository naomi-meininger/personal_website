import ProjectMark from "./ProjectMark.jsx";
import { useHot } from "./CaseStudy.jsx";

// A semester laid out like a wall calendar: month columns, a bar for each class, and the
// term's key dates (start, breaks, last day, finals) as markers listed underneath.

const DAY = 86400000;
const parse = (s) => new Date(`${s}T12:00:00`);
const fmt = (s, opts = { month: "short", day: "numeric" }) => parse(s).toLocaleDateString("en-US", opts);
const span = (d) => (d.until ? `${fmt(d.date)}–${parse(d.until).getMonth() === parse(d.date).getMonth() ? parse(d.until).getDate() : fmt(d.until)}` : fmt(d.date));

export default function SemesterCalendar({ term, info, courses, shortName }) {
  const { bind, cls, hot } = useHot();
  const first = parse(info.start);
  const last = parse(info.end);
  const from = new Date(first.getFullYear(), first.getMonth(), 1, 12);
  const to = new Date(last.getFullYear(), last.getMonth() + 1, 0, 12);
  const total = (to - from) / DAY + 1;
  const pct = (s) => ((parse(s) - from) / DAY / total) * 100;
  const width = (a, b) => ((parse(b) - parse(a)) / DAY + 1) / total * 100;

  const months = [];
  for (let d = new Date(from); d <= to; d = new Date(d.getFullYear(), d.getMonth() + 1, 1, 12)) {
    const end = new Date(d.getFullYear(), d.getMonth() + 1, 0, 12);
    months.push({ key: d.toISOString().slice(0, 7), name: d.toLocaleDateString("en-US", { month: "short" }), days: (end - d) / DAY + 1 });
  }

  // A faint line at the start of each week (Mondays), like a wall calendar's grid.
  const mondays = [];
  for (let d = new Date(from); d <= to; d = new Date(d.getTime() + DAY)) {
    if (d.getDay() === 1) mondays.push(((d - from) / DAY / total) * 100);
  }

  const today = new Date();
  const todayPct = today >= from && today <= to ? ((today - from) / DAY / total) * 100 : null;
  const marks = info.keyDates.map((d, i) => ({ ...d, n: i + 1 }));

  return (
    <figure className={`semcal reveal${hot ? " has-hot" : ""}`} aria-label={`${term} calendar`}>
      <div className="semcal-grid">
        <div className="semcal-months" aria-hidden="true">
          {months.map((m) => <span key={m.key} style={{ flexGrow: m.days }}>{m.name}</span>)}
        </div>

        <div className="semcal-body">
          {mondays.map((x) => <span key={x} className="semcal-week" style={{ left: `${x}%` }} aria-hidden="true" />)}
          {/* Shaded spans for breaks and finals, behind everything */}
          {marks.filter((d) => d.until).map((d) => (
            <span key={d.n} className={`semcal-band band-${d.kind}${cls(d.n)}`} style={{ left: `${pct(d.date)}%`, width: `${width(d.date, d.until)}%` }} aria-hidden="true" />
          ))}
          {todayPct !== null && (
            <span className="semcal-today" style={{ left: `${todayPct}%` }} aria-hidden="true"><span>Today</span></span>
          )}

          <ul className="semcal-rows">
            {courses.map((c) => {
              const [a, b] = c.dates ?? [info.start, info.classesEnd];
              const studies = [c.caseStudy ?? []].flat();
              return (
                <li key={c.id}>
                  <a href={`#${c.id}`} className={`semcal-bar${c.dates ? " is-short" : ""}`} style={{ left: `${pct(a)}%`, width: `${width(a, b)}%` }}>
                    <span className="semcal-code">{c.code}</span>
                    <span className="semcal-name">{shortName(c)}</span>
                    {studies.length > 0 && (
                      <span className="semcal-projects" aria-label={`Projects: ${studies.join(", ")}`}>
                        {studies.map((id) => <ProjectMark key={id} id={id} />)}
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="semcal-pins" aria-hidden="true">
            {marks.map((d) => (
              <span key={d.n} className={`semcal-pin${d.kind ? ` pin-${d.kind}` : ""}${cls(d.n)}`} style={{ left: `${pct(d.date)}%` }} {...bind(d.n)}>{d.n}</span>
            ))}
          </div>
        </div>
      </div>

      <figcaption>
        <ol className="semcal-key">
          {marks.map((d) => (
            <li key={d.n} className={cls(d.n).trim()} {...bind(d.n)}>
              <span className={`semcal-pin is-static${d.kind ? ` pin-${d.kind}` : ""}`} aria-hidden="true">{d.n}</span>
              <span className="semcal-key-date">{span(d)}</span> {d.label}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
