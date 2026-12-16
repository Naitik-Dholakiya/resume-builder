import { useResume } from "../../hooks/useResume";
import Field from "../common/Field";
import TipCard from "../suggestions/TipCard";

const PersonalInfoForm = () => {
  const { resumeData, setResumeData } = useResume();
  const p = resumeData.personalInfo;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setResumeData((prev) => ({ ...prev, personalInfo: { ...prev.personalInfo, [name]: value } }));
  };

  return (
    <div className="form-section">
      <header className="form-section__head">
        <h2>Let&rsquo;s start with the basics</h2>
        <p>Recruiters see this first. Keep it accurate and easy to reach you.</p>
      </header>

      <div className="form-grid">
        <Field label="Full name" htmlFor="fullName">
          <input id="fullName" name="fullName" className="ui-input" placeholder="e.g. Naitik Dholakiya" autoComplete="name" value={p.fullName} onChange={handleChange} />
        </Field>
        <Field label="Professional title" htmlFor="jobTitle">
          <input id="jobTitle" name="jobTitle" className="ui-input" placeholder="e.g. Senior Full-Stack Engineer" value={p.jobTitle} onChange={handleChange} />
        </Field>
        <Field label="Email" htmlFor="email">
          <input id="email" type="email" name="email" className="ui-input" placeholder="you@email.com" autoComplete="email" value={p.email} onChange={handleChange} />
        </Field>
        <Field label="Phone" htmlFor="phone">
          <input id="phone" type="tel" name="phone" className="ui-input" placeholder="+91 98765 43210" autoComplete="tel" value={p.phone} onChange={handleChange} />
        </Field>
        <Field label="Location" htmlFor="location" optional>
          <input id="location" name="location" className="ui-input" placeholder="City, Country" value={p.location} onChange={handleChange} />
        </Field>
        <Field label="LinkedIn" htmlFor="linkedin" optional>
          <input id="linkedin" name="linkedin" className="ui-input" placeholder="linkedin.com/in/username" value={p.linkedin} onChange={handleChange} />
        </Field>
        <Field label="Portfolio / website" htmlFor="website" optional className="span-2">
          <input id="website" name="website" className="ui-input" placeholder="yourportfolio.com" value={p.website} onChange={handleChange} />
        </Field>
      </div>

      <TipCard>Use a professional email address and skip your full street address — city and country are enough.</TipCard>
    </div>
  );
};

export default PersonalInfoForm;
