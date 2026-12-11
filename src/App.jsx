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

// 섹션 머리글: 번호 + 제목 (편집물 느낌)
function SectionHead({ no, title }) {
  return (
    <header className="section-head">
      <span className="no">{no}</span>
      <h2>{title}</h2>
    </header>
  );
}

export default function App() {
  return (
    <>
      <header className="site-header">
        <nav className="container nav">
          <a href="#home" className="logo">{profile.name}<span>.</span></a>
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
          <p className="eyebrow">Backend Developer · AWS Infrastructure</p>
          <h1>
            {profile.fullName}
            <span className="dot">.</span>
          </h1>
          <p className="hero-title">{profile.title}</p>
          <p className="intro">{profile.intro}</p>
          <dl className="hero-meta">
            <div>
              <dt>경력</dt>
              <dd>10년 이상</dd>
            </div>
            <div>
              <dt>현재</dt>
              <dd>네모 백엔드 · AWS 인프라</dd>
            </div>
            <div>
              <dt>연락</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
          </dl>
        </div>

        <section id="about">
          <div className="container">
            <SectionHead no="01" title="소개" />
            <ul className="summary">
              {summary.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="skill-table">
              {skillGroups.map((group) => (
                <div className="skill-row" key={group.label}>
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
            <SectionHead no="02" title="경력" />
            <ol className="timeline">
              {career.map((job) => (
                <li className="job" key={job.company + job.period}>
                  <div className="job-head">
                    <div className="period">{job.period}</div>
                    <div>
                      <h3>
                        {job.company}
                        <span className="role">{job.role}</span>
                      </h3>
                    </div>
                  </div>
                  <ul className="job-bullets">
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="projects">
          <div className="container">
            <SectionHead no="03" title="주요 프로젝트" />
            <div className="project-grid">
              {projects.map((p, i) => (
                <article className="project" key={p.title}>
                  <div className="project-no">{String(i + 1).padStart(2, '0')}</div>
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
            <SectionHead no="04" title="학력 및 자격" />
            <ul className="edu-list">
              {education.map((e) => (
                <li key={e.title}>
                  <span className="edu-title">{e.title}</span>
                  <span className="period">{e.meta}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="guestbook">
          <div className="container">
            <SectionHead no="05" title="방명록" />
            <Guestbook />
          </div>
        </section>

        <section id="contact">
          <div className="container">
            <SectionHead no="06" title="연락처" />
            <a className="big-link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="links">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <span>&copy; 2026 {profile.fullName}</span>
          <span className="period">Built with React · Vercel · Supabase</span>
        </div>
      </footer>
    </>
  );
}
