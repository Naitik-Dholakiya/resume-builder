import ModernTemplate from "../../templates/ModernTemplate";
import ExecutiveTemplate from "../../templates/ExecutiveTemplate";
import MinimalTemplate from "../../templates/MinimalTemplate";
import "../../templates/templates.css";

const TEMPLATE_MAP = {
  modern: ModernTemplate,
  executive: ExecutiveTemplate,
  minimal: MinimalTemplate
};

/**
 * Pure presentational resume. Receives `data` so it can be reused for the live
 * editor, the landing page mock-ups and the template thumbnails.
 */
const ResumePreview = ({ data, id = "resume-preview", overrideSettings }) => {
  const settings = { ...data.settings, ...(overrideSettings || {}) };
  const Template = TEMPLATE_MAP[settings.template] || ModernTemplate;

  return (
    <div
      id={id}
      className={`resume tpl-${settings.template} density-${settings.density}`}
      style={{ "--accent": settings.accent }}
    >
      <Template data={{ ...data, settings }} />
    </div>
  );
};

export default ResumePreview;
