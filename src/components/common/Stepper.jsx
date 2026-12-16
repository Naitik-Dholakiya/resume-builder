import { Check } from "lucide-react";
import { STEPS, isStepComplete } from "../../utils/steps";
import { useResume } from "../../hooks/useResume";

const Stepper = ({ step, onChange }) => {
  const { resumeData } = useResume();

  return (
    <nav className="stepper" aria-label="Resume sections">
      {STEPS.map((s, i) => {
        const Icon = s.icon;
        const active = step === i + 1;
        const done = isStepComplete(s.key, resumeData);
        return (
          <button
            key={s.key}
            type="button"
            className={`stepper__item ${active ? "is-active" : ""} ${done ? "is-done" : ""}`}
            onClick={() => onChange(i + 1)}
            aria-current={active ? "step" : undefined}
          >
            <span className="stepper__icon">{done && !active ? <Check size={16} strokeWidth={3} /> : <Icon size={16} />}</span>
            <span className="stepper__label">{s.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default Stepper;
