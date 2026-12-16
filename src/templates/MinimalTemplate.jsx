import { bulletLines, contactItems, dateRange } from "./shared";

const MinimalTemplate = ({ data }) => {
  const { personalInfo: p, summary, experience, education, skills, settings } = data;
  const contacts = contactItems(p);

  return (
    <>
      <header className="rt-header">
        <div className="rt-header-main">
          <h1 className={p.fullName ? "" : "rt-ph"}>{p.fullName || "Your Name"}</h1>
          {(p.jobTitle || !p.fullName) && (
            <div className={`rt-title ${p.jobTitle ? "" : "rt-ph"}`}>{p.jobTitle || "Your Professional Title"}</div>
          )}
        </div>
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
          <div>
            <p className="rt-summary">{summary}</p>
          </div>
        </section>
      )}

      {experience.length > 0 && (
        <section className="rt-section">
          <h2>Experience</h2>
          <div>
            {experience.map((e, i) => (
              <article className="rt-job" key={i}>
                <div className="rt-job-head">
                  <h3>
                    {e.jobTitle || "Job title"}
                    {e.company && <span className="rt-at"> · {e.company}</span>}
                  </h3>
                  <span className="rt-dates">{dateRange(e.startDate, e.endDate)}</span>
                </div>
                {e.location && <div className="rt-sub">{e.location}</div>}
                {bulletLines(e.description).length > 0 && (
                  <ul>
                    {bulletLines(e.description).map((l, j) => (
                      <li key={j}>{l}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="rt-section">
          <h2>Education</h2>
          <div>
            {education.map((e, i) => (
              <article className="rt-edu" key={i}>
                <div className="rt-job-head">
                  <h3>
                    {e.degree || "Degree"}
                    {e.school && <span className="rt-at"> · {e.school}</span>}
                  </h3>
                  <span className="rt-dates">{dateRange(e.startDate, e.endDate)}</span>
                </div>
                {(e.location || e.details) && (
                  <div className="rt-sub">{[e.location, e.details].filter(Boolean).join(" · ")}</div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section className="rt-section">
          <h2>Skills</h2>
          <div>
            <p className="rt-skilltext">
              {skills.map((s, i) => (
                <span key={i}>
                  {s.name}
                  {settings.showSkillLevel && <em> — {s.level}</em>}
                </span>
              ))}
            </p>
          </div>
        </section>
      )}
    </>
  );
};

export default MinimalTemplate;
