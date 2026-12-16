import { GraduationCap, Plus, Trash2 } from "lucide-react";
import { useResume } from "../../hooks/useResume";
import Field from "../common/Field";

const blankEdu = { degree: "", school: "", location: "", startDate: "", endDate: "", details: "" };

const EducationForm = () => {
  const { resumeData, setResumeData } = useResume();
  const list = resumeData.education;

  const commit = (next) => setResumeData((prev) => ({ ...prev, education: next }));
  const update = (i, patch) => commit(list.map((e, idx) => (idx === i ? { ...e, ...patch } : e)));

  return (
    <div className="form-section">
      <header className="form-section__head">
        <h2>Education</h2>
        <p>Start with your highest qualification. Certifications can go in the details line.</p>
      </header>

      {list.length === 0 && (
        <div className="empty-state">
          <GraduationCap size={28} />
          <strong>No education added</strong>
          <span>Add a degree, diploma or certification.</span>
        </div>
      )}

      {list.map((edu, i) => (
        <div className="entry-card" key={i}>
          <div className="entry-card__head">
            <span className="entry-card__num">{i + 1}</span>
            <div className="entry-card__title">
              <strong>{edu.degree || "New qualification"}</strong>
              <span>{edu.school || "Institution"}</span>
            </div>
            <div className="entry-card__actions">
              <button type="button" className="icon-btn icon-btn--danger" onClick={() => commit(list.filter((_, idx) => idx !== i))} aria-label="Remove education">
                <Trash2 size={15} />
              </button>
            </div>
          </div>

          <div className="form-grid">
            <Field label="Degree / qualification" htmlFor={`dg-${i}`} className="span-2">
              <input id={`dg-${i}`} className="ui-input" placeholder="B.E. in Computer Engineering" value={edu.degree} onChange={(e) => update(i, { degree: e.target.value })} />
            </Field>
            <Field label="Institution" htmlFor={`sc-${i}`}>
              <input id={`sc-${i}`} className="ui-input" placeholder="Gujarat Technological University" value={edu.school} onChange={(e) => update(i, { school: e.target.value })} />
            </Field>
            <Field label="Location" htmlFor={`el-${i}`} optional>
              <input id={`el-${i}`} className="ui-input" placeholder="Ahmedabad" value={edu.location} onChange={(e) => update(i, { location: e.target.value })} />
            </Field>
            <Field label="Start" htmlFor={`es-${i}`}>
              <input id={`es-${i}`} className="ui-input" placeholder="2015" value={edu.startDate} onChange={(e) => update(i, { startDate: e.target.value })} />
            </Field>
            <Field label="End" htmlFor={`ee-${i}`}>
              <input id={`ee-${i}`} className="ui-input" placeholder="2019" value={edu.endDate} onChange={(e) => update(i, { endDate: e.target.value })} />
            </Field>
            <Field label="Highlights" htmlFor={`ed-${i}`} optional className="span-2">
              <input id={`ed-${i}`} className="ui-input" placeholder="CGPA 8.9 · Hackathon winner · Relevant coursework" value={edu.details} onChange={(e) => update(i, { details: e.target.value })} />
            </Field>
          </div>
        </div>
      ))}

      <button type="button" className="ui-btn ui-btn--outline ui-btn--block" onClick={() => commit([...list, { ...blankEdu }])}>
        <Plus size={16} /> Add education
      </button>
    </div>
  );
};

export default EducationForm;
