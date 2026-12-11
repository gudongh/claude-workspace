import Guestbook from './components/Guestbook.jsx';
import {
  profile,
  summary,
  skillGroups,
  career,
  projects,
  education,
  navItems,
} from './data.js';

export default function App() {
  return (
    <>
      <header className="site-header">
        <nav className="container nav">
          <a href="#home" className="logo">{profile.name}</a>
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <div className="hero container" id="home">
          <div className="avatar">dh</div>
          <h1>{profile.fullName}</h1>
          <p className="job">{profile.title}</p>
          <p className="intro">{profile.intro}</p>
        </div>

        <section id="about">
          <div className="container">
            <h2>소개</h2>
            <ul className="summary">
              {summary.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.label}>
                  <h3>{group.label}</h3>
                  <div className="skills">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="career">
          <div className="container">
            <h2>경력</h2>
            <div className="timeline">
              {career.map((job) => (
                <article className="card" key={job.company + job.period}>
                  <div className="period">{job.period}</div>
                  <h3>{job.role}</h3>
                  <div className="company">{job.company}</div>
                  <ul>
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="container">
            <h2>주요 프로젝트</h2>
            <div className="project-grid">
              {projects.map((p) => (
                <article className="card" key={p.title}>
                  <div className="period">{p.period}</div>
                  <h3>{p.title}</h3>
                  <p className="project-desc">{p.description}</p>
                  <div className="skills">
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education">
          <div className="container">
            <h2>학력 및 자격</h2>
            <div className="contact-list">
              {education.map((e) => (
                <div className="contact-item" key={e.title}>
                  <span>{e.title}</span>
                  <span className="muted">{e.meta}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="guestbook">
          <div className="container">
            <h2>방명록</h2>
            <Guestbook />
          </div>
        </section>

        <section id="contact">
          <div className="container">
            <h2>연락처</h2>
            <div className="contact-list">
              <div className="contact-item">
                <span>이메일</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
              <div className="contact-item">
                <span>GitHub</span>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  {profile.github.replace('https://', '')}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>&copy; 2026 {profile.fullName}. All rights reserved.</footer>
    </>
  );
}
