import { bulletLines, contactItems, dateRange, LEVEL_DOTS } from "./shared";

const ModernTemplate = ({ data }) => {
  const { personalInfo: p, summary, experience, education, skills, settings } = data;
  const contacts = contactItems(p);

  return (
    <>
      <header className="rt-header">
        <h1 className={p.fullName ? "" : "rt-ph"}>{p.fullName || "Your Name"}</h1>
        {(p.jobTitle || !p.fullName) && (
          <div className={`rt-title ${p.jobTitle ? "" : "rt-ph"}`}>{p.jobTitle || "Your Professional Title"}</div>
        )}
        {contacts.length > 0 && (
          <div className="rt-contact">
            {contacts.map((c) => (
              <span key={c.key}>{c.node}</span>
            ))}
          </div>
        )}
      </header>

      {summary && (
        <section className="rt-section">
          <h2>Profile</h2>
          <p className="rt-summary">{summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="rt-section">
          <h2>Experience</h2>
          {experience.map((e, i) => (
            <article className="rt-job" key={i}>
              <div className="rt-job-head">
                <h3>{e.jobTitle || "Job title"}</h3>
                <span className="rt-dates">{dateRange(e.startDate, e.endDate)}</span>
              </div>
              <div className="rt-sub">
                {[e.company, e.location].filter(Boolean).join(" · ")}
              </div>
              {bulletLines(e.description).length > 0 && (
                <ul>
                  {bulletLines(e.description).map((l, j) => (
                    <li key={j}>{l}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section className="rt-section">
          <h2>Skills</h2>
          <div className="rt-chips">
            {skills.map((s, i) => (
              <span className="rt-chip" key={i}>
                {s.name}
                {settings.showSkillLevel && (
                  <span className="rt-dots" aria-label={s.level}>
                    {[1, 2, 3].map((n) => (
                      <i key={n} className={n <= (LEVEL_DOTS[s.level] || 1) ? "on" : ""} />
                    ))}
                  </span>
                )}
              </span>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="rt-section">
          <h2>Education</h2>
          {education.map((e, i) => (
            <article className="rt-edu" key={i}>
              <div className="rt-job-head">
                <h3>{e.degree || "Degree"}</h3>
                <span className="rt-dates">{dateRange(e.startDate, e.endDate)}</span>
              </div>
              <div className="rt-sub">{[e.school, e.location].filter(Boolean).join(" · ")}</div>
              {e.details && <p className="rt-detail">{e.details}</p>}
            </article>
          ))}
        </section>
      )}
    </>
  );
};

export default ModernTemplate;
