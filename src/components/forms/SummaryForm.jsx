import { useResume } from "../../hooks/useResume";
import Field from "../common/Field";
import TipCard from "../suggestions/TipCard";

const SummaryForm = () => {
  const { resumeData, setResumeData } = useResume();
  const len = resumeData.summary.length;
  const status = len === 0 ? "" : len < 150 ? "short" : len <= 450 ? "good" : "long";
  const statusText = { "": "", short: "A little short — aim for 2–3 sentences", good: "Great length", long: "Getting long — trim to the essentials" };

  return (
    <div className="form-section">
      <header className="form-section__head">
        <h2>Your professional summary</h2>
        <p>A short pitch at the top of your resume. Make the reader want to keep going.</p>
      </header>

      <Field label="Summary" htmlFor="summary">
        <textarea
          id="summary"
          rows={7}
          className="ui-input"
          placeholder="Results-driven engineer with 7+ years of experience building…"
          value={resumeData.summary}
          onChange={(e) => setResumeData((prev) => ({ ...prev, summary: e.target.value }))}
        />
      </Field>

      <div className="counter">
        <span className={`counter__status ${status}`}>{statusText[status]}</span>
        <span>{len} characters</span>
      </div>

      <TipCard title="Formula that works">
        <em>Who you are</em> + <em>years of experience</em> + <em>your biggest result</em> + <em>what you want next</em>.
        Mention the keywords from the job description.
      </TipCard>
    </div>
  );
};

export default SummaryForm;
