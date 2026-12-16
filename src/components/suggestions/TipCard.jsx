import { Lightbulb } from "lucide-react";

const TipCard = ({ title = "Pro tip", children }) => (
  <aside className="tip-card">
    <Lightbulb size={18} />
    <div>
      <strong>{title}</strong>
      <div>{children}</div>
    </div>
  </aside>
);

export default TipCard;
