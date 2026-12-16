import { ArrowDown, ArrowUp, Briefcase, Plus, Trash2 } from "lucide-react";
import { useResume } from "../../hooks/useResume";
import Field from "../common/Field";
import TipCard from "../suggestions/TipCard";
import { bulletLines } from "../../templates/shared";

const blankJob = { jobTitle: "", company: "", location: "", startDate: "", endDate: "", description: "" };

const ExperienceForm = () => {
  const { resumeData, setResumeData } = useResume();
  const list = resumeData.experience;

  const commit = (next) => setResumeData((prev) => ({ ...prev, experience: next }));

  const add = () => commit([...list, { ...blankJob }]);
  const remove = (i) => commit(list.filter((_, idx) => idx !== i));
  const update = (i, patch) => commit(list.map((job, idx) => (idx === i ? { ...job, ...patch } : job)));
  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= list.length) return;
    const next = [...list];
    [next[i], next[j]] = [next[j], next[i]];
    commit(next);
  };

  return (
    <div className="form-section">
      <header className="form-section__head">
        <h2>Work experience</h2>
        <p>List your most recent role first. Focus on outcomes, not duties.</p>
      </header>

      {list.length === 0 && (
        <div className="empty-state">
          <Briefcase size={28} />
          <strong>No positions yet</strong>
          <span>Add your first role to start building your story.</span>
        </div>
      )}

      {list.map((job, i) => {
        const current = job.endDate.trim().toLowerCase() === "present";
        return (
          <div className="entry-card" key={i}>
            <div className="entry-card__head">
              <span className="entry-card__num">{i + 1}</span>
              <div className="entry-card__title">
                <strong>{job.jobTitle || "New position"}</strong>
                <span>{job.company || "Company"}</span>
              </div>
              <div className="entry-card__actions">
                <button type="button" className="icon-btn" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">
                  <ArrowUp size={15} />
                </button>
                <button type="button" className="icon-btn" onClick={() => move(i, 1)} disabled={i === list.length - 1} aria-label="Move down">
                  <ArrowDown size={15} />
                </button>
                <button type="button" className="icon-btn icon-btn--danger" onClick={() => remove(i)} aria-label="Remove position">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>

            <div className="form-grid">
              <Field label="Job title" htmlFor={`jt-${i}`}>
                <input id={`jt-${i}`} className="ui-input" placeholder="Senior Software Engineer" value={job.jobTitle} onChange={(e) => update(i, { jobTitle: e.target.value })} />
              </Field>
              <Field label="Company" htmlFor={`co-${i}`}>
                <input id={`co-${i}`} className="ui-input" placeholder="Northwind Commerce" value={job.company} onChange={(e) => update(i, { company: e.target.value })} />
              </Field>
              <Field label="Location" htmlFor={`lo-${i}`} optional>
                <input id={`lo-${i}`} className="ui-input" placeholder="Bengaluru" value={job.location} onChange={(e) => update(i, { location: e.target.value })} />
              </Field>
              <div className="form-grid form-grid--tight">
                <Field label="Start" htmlFor={`sd-${i}`}>
                  <input id={`sd-${i}`} className="ui-input" placeholder="Mar 2022" value={job.startDate} onChange={(e) => update(i, { startDate: e.target.value })} />
                </Field>
                <Field label="End" htmlFor={`ed-${i}`}>
                  <input id={`ed-${i}`} className="ui-input" placeholder="Present" value={job.endDate} disabled={current} onChange={(e) => update(i, { endDate: e.target.value })} />
                </Field>
              </div>
              <label className="check span-2">
                <input type="checkbox" checked={current} onChange={(e) => update(i, { endDate: e.target.checked ? "Present" : "" })} />
                <span>I currently work here</span>
              </label>
              <Field
                label="Achievements & responsibilities"
                htmlFor={`ds-${i}`}
                className="span-2"
                hint={`One bullet per line · ${bulletLines(job.description).length} bullet${bulletLines(job.description).length === 1 ? "" : "s"}`}
              >
                <textarea
                  id={`ds-${i}`}
                  rows={5}
                  className="ui-input"
                  placeholder={"Led a 5-person team to rebuild checkout, lifting conversion by 18%\nCut API latency from 820ms to 240ms with Redis caching"}
                  value={job.description}
                  onChange={(e) => update(i, { description: e.target.value })}
                />
              </Field>
            </div>
          </div>
        );
      })}

      <button type="button" className="ui-btn ui-btn--outline ui-btn--block" onClick={add}>
        <Plus size={16} /> Add position
      </button>

      <TipCard title="Start every bullet with a strong verb">
        &ldquo;Led&rdquo;, &ldquo;Built&rdquo;, &ldquo;Reduced&rdquo;, &ldquo;Launched&rdquo;. Then add a number: <em>%, ₹/$, users, hours saved</em>. Numbers are what make recruiters stop scrolling.
      </TipCard>
    </div>
  );
};

export default ExperienceForm;
