import { useState } from "react";
import { Plus, X } from "lucide-react";
import { useResume } from "../../hooks/useResume";
import Field from "../common/Field";
import TipCard from "../suggestions/TipCard";

const SUGGESTED = {
  Technical: ["JavaScript", "TypeScript", "React", "Node.js", "Laravel", "Python", "MySQL", "MongoDB", "Git", "REST APIs", "Tailwind CSS", "Docker"],
  Professional: ["Leadership", "Communication", "Problem Solving", "Project Management", "Agile / Scrum", "Stakeholder Management", "Data Analysis", "Mentoring"]
};

const LEVELS = ["Beginner", "Intermediate", "Expert"];

const SkillsForm = () => {
  const { resumeData, setResumeData, updateSettings } = useResume();
  const [skill, setSkill] = useState("");
  const [level, setLevel] = useState("Intermediate");
  const skills = resumeData.skills;

  const has = (name) => skills.some((s) => s.name.toLowerCase() === name.toLowerCase());

  const addSkill = (name, lvl = level) => {
    const clean = name.trim();
    if (!clean || has(clean)) return;
    setResumeData((prev) => ({ ...prev, skills: [...prev.skills, { name: clean, level: lvl }] }));
    setSkill("");
  };

  const removeSkill = (i) => setResumeData((prev) => ({ ...prev, skills: prev.skills.filter((_, idx) => idx !== i) }));
  const setSkillLevel = (i, lvl) =>
    setResumeData((prev) => ({ ...prev, skills: prev.skills.map((s, idx) => (idx === i ? { ...s, level: lvl } : s)) }));

  return (
    <div className="form-section">
      <header className="form-section__head">
        <h2>Skills</h2>
        <p>Add the tools and strengths that match the roles you&rsquo;re applying for.</p>
      </header>

      <Field label="Add a skill" htmlFor="skill-input">
        <div className="inline-add">
          <input
            id="skill-input"
            className="ui-input"
            placeholder="Type a skill and press Enter"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addSkill(skill);
              }
            }}
          />
          <select className="ui-input" value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Proficiency">
            {LEVELS.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
          <button type="button" className="ui-btn ui-btn--accent" onClick={() => addSkill(skill)}>
            <Plus size={16} /> Add
          </button>
        </div>
      </Field>

      {Object.entries(SUGGESTED).map(([group, items]) => (
        <div className="quick-add" key={group}>
          <div className="quick-add__label">{group} · quick add</div>
          <div className="chip-row">
            {items.map((s) => (
              <button key={s} type="button" className={`pill ${has(s) ? "is-on" : ""}`} disabled={has(s)} onClick={() => addSkill(s)}>
                {has(s) ? "✓ " : "+ "}
                {s}
              </button>
            ))}
          </div>
        </div>
      ))}

      {skills.length > 0 && (
        <div className="skill-list">
          <div className="skill-list__head">
            <strong>
              Your skills <span>({skills.length})</span>
            </strong>
            <label className="switch">
              <input type="checkbox" checked={resumeData.settings.showSkillLevel} onChange={(e) => updateSettings({ showSkillLevel: e.target.checked })} />
              <span className="switch__track" />
              <span>Show proficiency on resume</span>
            </label>
          </div>
          {skills.map((s, i) => (
            <div className="skill-row" key={s.name + i}>
              <span className="skill-row__name">{s.name}</span>
              <select className="ui-input ui-input--sm" value={s.level} onChange={(e) => setSkillLevel(i, e.target.value)} aria-label={`${s.name} proficiency`}>
                {LEVELS.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
              <button type="button" className="icon-btn icon-btn--danger" onClick={() => removeSkill(i)} aria-label={`Remove ${s.name}`}>
                <X size={15} />
              </button>
            </div>
          ))}
        </div>
      )}

      <TipCard title="Mirror the job post">
        Applicant tracking systems match keywords literally. If the posting says &ldquo;REST APIs&rdquo;, use that exact wording rather than &ldquo;web services&rdquo;.
      </TipCard>
    </div>
  );
};

export default SkillsForm;
