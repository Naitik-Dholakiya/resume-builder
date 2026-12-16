import { useState } from "react";
import { Check, ChevronDown, Circle, Lightbulb } from "lucide-react";
import { useResume } from "../../hooks/useResume";
import { calculateScore, scoreTier } from "../../utils/calculateScore";

const RADIUS = 30;
const CIRC = 2 * Math.PI * RADIUS;

const ResumeScore = ({ onJump }) => {
  const { resumeData } = useResume();
  const [open, setOpen] = useState(false);
  const { score, breakdown } = calculateScore(resumeData);
  const tier = scoreTier(score);
  const next = breakdown.find((b) => !b.status);

  return (
    <div className={`score-card tone-${tier.tone}`}>
      <div className="score-card__top">
        <div className="score-ring" role="img" aria-label={`Resume score ${score} out of 100`}>
          <svg width="72" height="72" viewBox="0 0 72 72">
            <circle cx="36" cy="36" r={RADIUS} className="score-ring__track" />
            <circle
              cx="36"
              cy="36"
              r={RADIUS}
              className="score-ring__bar"
              strokeDasharray={CIRC}
              strokeDashoffset={CIRC - (score / 100) * CIRC}
              transform="rotate(-90 36 36)"
            />
          </svg>
          <span>{score}</span>
        </div>

        <div className="score-card__copy">
          <div className="score-card__label">
            Resume strength · <strong>{tier.label}</strong>
          </div>
          {next ? (
            <p className="score-card__tip">
              <Lightbulb size={14} />
              <span>
                <b>+{next.points} pts:</b> {next.hint}
              </span>
            </p>
          ) : (
            <p className="score-card__tip">
              <Check size={14} />
              <span>Perfect score — your resume is ready to send.</span>
            </p>
          )}
        </div>
      </div>

      <button className="score-card__toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? "Hide" : "View"} checklist
        <ChevronDown size={15} className={open ? "flip" : ""} />
      </button>

      {open && (
        <ul className="score-list">
          {breakdown.map((item) => (
            <li key={item.label} className={item.status ? "done" : ""}>
              <button type="button" onClick={() => onJump && onJump(item.step)} disabled={item.status}>
                {item.status ? <Check size={15} /> : <Circle size={15} />}
                <span>{item.label}</span>
                <em>{item.status ? `+${item.points}` : item.points}</em>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ResumeScore;
