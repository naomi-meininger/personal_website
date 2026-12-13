import { useEffect, useState } from "react";
import mount from "../mount.jsx";
import { projects } from "../data/projects.js";
import ProjectMark from "../components/ProjectMark.jsx";
import Layout, { ExternalLink } from "../components/Layout.jsx";
import Ecotein from "../components/Ecotein.jsx";
import Greenroom from "../components/Greenroom.jsx";
import Understudy from "../components/Understudy.jsx";
import { program, courses, termNotes, terms } from "../data/masters.js";

// Full project write-ups a class can point to with `caseStudy`.
const caseStudies = { ecotein: Ecotein, greenroom: Greenroom, understudy: Understudy };

function Course({ course, hidden }) {
  // `caseStudy` can be one id or a list of ids, shown in order.
  const studies = [course.caseStudy ?? []].flat().map((id) => caseStudies[id]).filter(Boolean);
  return (
    <article className="course course-panel" id={course.id} aria-labelledby={`${course.id}-title`} hidden={hidden} role="tabpanel">
      <div className="course-head reveal">
        <p className="course-meta">{course.code} · {course.term}{course.when ? ` · ${course.when}` : ""}</p>
        <h3 id={`${course.id}-title`} className="course-title">{course.name}</h3>
        {course.summary && <p>{course.summary}</p>}
        {course.highlights?.length > 0 && (
          <ul className="course-highlights">{course.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        )}
        {course.links?.length > 0 && (
          <div className="entry-links">{course.links.map((l) => <ExternalLink key={l.href} href={l.href}>{l.label}</ExternalLink>)}</div>
        )}
      </div>
      {studies.length > 0 && <div className="case-list">{studies.map((CaseStudy, i) => <CaseStudy key={i} />)}</div>}
      {course.finalProject && (
        <div className="course-projects">
          {[course.finalProject].map((id) => {
            const p = projects.find((x) => x.id === id);
            if (!p) return null;
            return (
              <a key={id} className="course-project reveal" href={`projects.html#${id}`}>
                <ProjectMark id={id} />
                <span className="course-project-text">
                  <span className="course-project-label">Final project{p.status ? `, ${p.status.toLowerCase()}` : ""}</span>
                  <strong>{p.title}</strong>
                  <span className="course-project-desc">{p.short ?? p.body[0]}</span>
                </span>
                <span className="course-project-action"><span className="course-project-arrow" aria-hidden="true">→</span>View</span>
              </a>
            );
          })}
        </div>
      )}
      {course.advisor && (
        <p className="course-advisor">Advisor: <ExternalLink href={course.advisor.href}>{course.advisor.name}</ExternalLink></p>
      )}
      {course.upcoming && (
        <p className="course-upcoming"><span className="upcoming-dot" aria-hidden="true"></span>{course.upcoming}</p>
      )}
    </article>
  );
}

// Group classes by term, oldest term first so the columns read left to right like a calendar.
function byTerm(list) {
  const out = [];
  for (const c of list) {
    let t = out.find((x) => x.term === c.term);
    if (!t) out.push((t = { term: c.term, courses: [] }));
    t.courses.push(c);
  }
  const key = (t) => terms[t.term]?.start ?? t.term;
  return out.sort((a, b) => key(a).localeCompare(key(b)));
}

const fmt = (s) => new Date(`${s}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" });
const termStatus = (t) => {
  const dates = terms[t];
  if (!dates) return termNotes[t] ?? "";
  const now = new Date(), start = new Date(`${dates.start}T00:00:00`), end = new Date(`${dates.end}T23:59:59`);
  return now < start ? "Upcoming" : now > end ? "Done" : "Now";
};

// Which class to show: the one a link points to (its id, or anything inside it, like a case
// study section), otherwise the first class of the term in progress.
function initialCourse(grouped) {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (courses.some((c) => c.id === id)) return id;
  if (id.startsWith("gr-") || id === "greenroom") return courses.find((c) => [c.caseStudy].flat().includes("greenroom"))?.id;
  if (id.startsWith("us-") || id === "understudy") return courses.find((c) => [c.caseStudy].flat().includes("understudy"))?.id;
  if (id && !id.startsWith("term-")) {
    const eco = courses.find((c) => [c.caseStudy].flat().includes("ecotein"));
    if (eco) return eco.id;
  }
  const current = grouped.find((t) => termStatus(t.term) === "Now") ?? grouped[0];
  return current.courses[0].id;
}

function Masters() {
  const grouped = byTerm(courses);
  const [selected, setSelected] = useState(() => initialCourse(grouped));

  useEffect(() => {
    const onHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const next = initialCourse(grouped);
      if (next) setSelected(next);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const pick = (id) => {
    setSelected(id);
    history.replaceState(null, "", `#${id}`);
  };

  const onKey = (e) => {
    const order = grouped.flatMap((t) => t.courses.map((c) => c.id));
    const i = order.indexOf(selected);
    const go = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!go) return;
    e.preventDefault();
    const next = order[(i + go + order.length) % order.length];
    pick(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <Layout current="masters">
      <div className="wrap page-intro">
        <h1 className="page-title reveal">Current: Master's Program</h1>
        <p className="lede reveal">{program.degree}, {program.school}. Started {program.started}.</p>
        <p className="reveal">{program.intro}</p>
      </div>

      <div className="wrap">
        <div className="planner reveal" role="tablist" aria-label="Classes by semester" aria-orientation="horizontal" onKeyDown={onKey}>
          {grouped.map((t) => {
            const status = termStatus(t.term);
            const dates = terms[t.term];
            return (
              <section key={t.term} className={`planner-term term-${status.toLowerCase()}`} aria-label={t.term} role="presentation">
                <header className="planner-head">
                  <h2>{t.term}</h2>
                  {status && <span className="planner-status">{status}</span>}
                  {dates && <p>{fmt(dates.start)} – {fmt(dates.end)}</p>}
                </header>
                <div className="planner-blocks" role="presentation">
                  {t.courses.map((c) => {
                    const studies = [c.caseStudy ?? []].flat();
                    const on = c.id === selected;
                    return (
                      <button key={c.id} id={`tab-${c.id}`} type="button" role="tab" aria-selected={on} aria-controls={c.id}
                        tabIndex={on ? 0 : -1} className={`planner-block${on ? " is-on" : ""}`} onClick={() => pick(c.id)}>
                        <span className="planner-code">{c.code}</span>
                        <span className="planner-name">{c.short ?? c.name}</span>
                        <span className="planner-foot">
                          {c.when && <span className="planner-when">{c.when}</span>}
                          {studies.length > 0 && (
                            <span className="planner-marks" aria-hidden="true">{studies.map((id) => <ProjectMark key={id} id={id} />)}</span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {courses.map((c) => <Course key={c.id} course={c} hidden={c.id !== selected} />)}
      </div>
    </Layout>
  );
}

mount(<Masters />);
