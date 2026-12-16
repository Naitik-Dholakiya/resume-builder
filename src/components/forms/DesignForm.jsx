import { Check } from "lucide-react";
import { useResume } from "../../hooks/useResume";
import ResumePreview from "../preview/ResumePreview";
import ScaledPage from "../common/ScaledPage";
import { ACCENT_PRESETS, TEMPLATES, sampleResume } from "../../utils/resumeDefaults";

const DesignForm = () => {
  const { resumeData, updateSettings } = useResume();
  const { settings } = resumeData;

  return (
    <div className="form-section">
      <header className="form-section__head">
        <h2>Make it yours</h2>
        <p>Every template is a single, parse-friendly layout. Switch freely — your content stays put.</p>
      </header>

      <div className="form-label">Template</div>
      <div className="template-picker">
        {TEMPLATES.map((t) => (
          <button key={t.key} type="button" className={`template-card ${settings.template === t.key ? "is-active" : ""}`} onClick={() => updateSettings({ template: t.key })}>
            <div className="template-card__thumb" aria-hidden="true">
              <ScaledPage>
                <ResumePreview id={`thumb-${t.key}`} data={sampleResume} overrideSettings={{ template: t.key, accent: settings.accent, density: "comfortable" }} />
              </ScaledPage>
              {settings.template === t.key && (
                <span className="template-card__check">
                  <Check size={14} strokeWidth={3} />
                </span>
              )}
            </div>
            <strong>{t.name}</strong>
            <span>{t.blurb}</span>
          </button>
        ))}
      </div>

      <div className="form-label">Accent colour</div>
      <div className="swatches">
        {ACCENT_PRESETS.map((c) => (
          <button key={c.value} type="button" className={`swatch ${settings.accent.toLowerCase() === c.value ? "is-active" : ""}`} style={{ "--c": c.value }} onClick={() => updateSettings({ accent: c.value })} aria-label={c.name} title={c.name}>
            {settings.accent.toLowerCase() === c.value && <Check size={15} strokeWidth={3} />}
          </button>
        ))}
        <label className="swatch swatch--custom" title="Custom colour">
          <input type="color" value={settings.accent} onChange={(e) => updateSettings({ accent: e.target.value })} aria-label="Custom accent colour" />
          <span>Custom</span>
        </label>
      </div>

      <div className="form-label">Spacing</div>
      <div className="segmented segmented--full">
        {["comfortable", "compact"].map((d) => (
          <button key={d} type="button" className={settings.density === d ? "is-active" : ""} onClick={() => updateSettings({ density: d })}>
            {d === "comfortable" ? "Comfortable" : "Compact — fit more on a page"}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DesignForm;
