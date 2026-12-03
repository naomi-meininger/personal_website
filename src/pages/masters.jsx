import mount from "../mount.jsx";
import { projects } from "../data/projects.js";
import ProjectMark from "../components/ProjectMark.jsx";
import Layout, { ExternalLink } from "../components/Layout.jsx";
import Ecotein from "../components/Ecotein.jsx";
import Greenroom from "../components/Greenroom.jsx";
import Understudy from "../components/Understudy.jsx";
import SemesterCalendar from "../components/SemesterCalendar.jsx";
import { program, courses, termNotes, terms } from "../data/masters.js";

// Full project write-ups a class can point to with `caseStudy`.
const caseStudies = { ecotein: Ecotein, greenroom: Greenroom, understudy: Understudy };

function Course({ course }) {
  // `caseStudy` can be one id or a list of ids, shown in order.
  const studies = [course.caseStudy ?? []].flat().map((id) => caseStudies[id]).filter(Boolean);
  return (
    <article className="course" id={course.id} aria-labelledby={`${course.id}-title`}>
      <div className="course-head reveal">
        <p className="course-tile" aria-label={`${course.code}${course.when ? `, ${course.when}` : ""}`}>
          <span className="tile-top" aria-hidden="true">{course.code.split(" ")[0]}</span>
          <span className="tile-num" aria-hidden="true">{course.code.split(" ").slice(1).join(" ")}</span>
          <span className="tile-when" aria-hidden="true">{course.when ?? course.term}</span>
        </p>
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
      {course.upcoming && (
        <p className="course-upcoming"><span className="upcoming-dot" aria-hidden="true"></span>{course.upcoming}</p>
      )}
    </article>
  );
}

// Group classes by term, keeping the order they're listed in masters.js (newest first).
function byTerm(list) {
  const terms = [];
  for (const c of list) {
    let t = terms.find((x) => x.term === c.term);
    if (!t) terms.push((t = { term: c.term, courses: [] }));
    t.courses.push(c);
  }
  return terms;
}

function Masters() {
  return (
    <Layout current="masters">
      <div className="wrap page-intro">
        <h1 className="page-title reveal">Current: Master's Program</h1>
        <p className="lede reveal">{program.degree}, {program.school}. Started {program.started}.</p>
        <p className="reveal">{program.intro}</p>
      </div>

      {byTerm(courses).map((t) => {
        const id = `term-${t.term.toLowerCase().replace(/\s+/g, "-")}`;
        return (
          <section key={t.term} className="term" aria-labelledby={id}>
            <div className="wrap">
              <div className="group-head reveal">
                <h2 id={id}>{t.term}</h2>
                <p>{t.courses.length} {t.courses.length === 1 ? "class" : "classes"}{termNotes[t.term] ? `, ${termNotes[t.term]}` : ""}</p>
              </div>
              {terms[t.term] && (
                <SemesterCalendar term={t.term} info={terms[t.term]} courses={t.courses} shortName={(c) => c.short ?? c.name} />
              )}
              {t.courses.map((c) => <Course key={c.id} course={c} />)}
            </div>
          </section>
        );
      })}
    </Layout>
  );
}

mount(<Masters />);
