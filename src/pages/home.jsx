import mount from "../mount.jsx";
import Layout, { ExternalLink } from "../components/Layout.jsx";
import CreditLine from "../components/CreditLine.jsx";
import SkillTags from "../components/SkillTags.jsx";
import { experience, education } from "../data/experience.js";
import { links } from "../data/links.js";
import portrait from "../assets/images/naomi.jpg";

function Home() {
  return (
    <Layout current="home">
      <section className="hero">
        <div className="wrap">
          <div className="reveal">
            <h1 className="marquee">Naomi<br />Meininger</h1>
            <p className="lede">
              I'm a software engineer at Disney Streaming and a master's student at USC in Integrated Design,
              Business, and Technology. I studied computer science at Tufts, with minors in mathematics and theater,
              and graduated magna cum laude in 2024.
            </p>
            <p className="focus">
              I love taking on challenges that benefit everyday people. At Disney Streaming, the systems I build reach
              real customers every day, and on my own I built <a className="text-link" href="projects.html#theatermax">TheaterMax</a> so
              theatergoers can compare tickets across sellers, fees included, instead of overpaying on resale. I'm
              especially drawn to where technology meets the arts and entertainment, and to making messy, high-stakes work
              feel simple for the people doing it. My two final projects at USC did just that:{" "}
              <a className="text-link" href="masters.html#greenroom">greenroom</a> helps booking agents price a tour before
              they commit, and <a className="text-link" href="masters.html#understudy">Understudy</a> lets understudies
              rehearse a show before they step on stage.
            </p>
            <p className="muted">Outside of work I'm an avid musical theater fan, and in 2023 I directed my first show.</p>
            <div className="actions">
              <ExternalLink className="button" href={links.resume}>Download résumé</ExternalLink>
              <ExternalLink href={links.github}>GitHub</ExternalLink>
              <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
              <a className="text-link" href={`mailto:${links.email}`}>Email</a>
            </div>
          </div>
          <figure className="arch reveal">
            <img src={portrait} alt="Portrait of Naomi Meininger in front of autumn leaves" width="880" height="1100" />
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="experience">
        <div className="wrap split">
          <h2 id="experience" className="reveal">Experience</h2>
          <ol className="credits">
            {experience.map((job) => (
              <li key={job.id} id={job.id} className="reveal reveal-credit">
                <CreditLine role={job.role} who={job.org} />
                <p className="credit-meta">{job.dates}</p>
                <p className="credit-note">{job.note}</p>
                <SkillTags skills={job.skills} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="education">
        <div className="wrap split">
          <h2 id="education" className="reveal">Education</h2>
          <ol className="credits">
            {education.map((school) => (
              <li key={school.school} className="reveal reveal-credit">
                <CreditLine role={school.degree} who={school.school} />
                <p className="credit-meta">{school.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="more">
        <div className="wrap split">
          <h2 id="more" className="reveal">More</h2>
          <ul className="next-links">
            <li className="reveal"><a href="masters.html"><strong>Master's Program</strong><span>Classes and projects from my M.S. in Integrated Design, Business, and Technology at USC</span></a></li>
            <li className="reveal"><a href="projects.html"><strong>Projects</strong><span>Network security, sports analytics, image compression and more</span></a></li>
            <li className="reveal"><a href="skills.html"><strong>Skills</strong><span>Languages, frameworks and tools I work with</span></a></li>
            <li className="reveal"><a href="ventures.html"><strong>Theater &amp; Teaching</strong><span>Directing <i>tick, tick... BOOM!</i> and teaching a course on Disney</span></a></li>
          </ul>
        </div>
      </section>
    </Layout>
  );
}

mount(<Home />);
