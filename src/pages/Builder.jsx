import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Download, Eye, FileText, Pencil, RotateCcw, Sparkles, X } from "lucide-react";
import { useResume } from "../hooks/useResume";
import PersonalInfoForm from "../components/forms/PersonalInfoForm";
import SummaryForm from "../components/forms/SummaryForm";
import ExperienceForm from "../components/forms/ExperienceForm";
import EducationForm from "../components/forms/EducationForm";
import SkillsForm from "../components/forms/SkillsForm";
import DesignForm from "../components/forms/DesignForm";
import ResumePreview from "../components/preview/ResumePreview";
import ResumeScore from "../components/common/ResumeScore";
import Stepper from "../components/common/Stepper";
import ScaledPage, { PAGE_HEIGHT } from "../components/common/ScaledPage";
import { exportPDF } from "../utils/exportPdf";
import { STEPS } from "../utils/steps";
import { isBlank } from "../templates/shared";
import { TEMPLATES } from "../utils/resumeDefaults";

const FORMS = [PersonalInfoForm, SummaryForm, ExperienceForm, EducationForm, SkillsForm, DesignForm];

const Builder = () => {
  const { resumeData, sessionExpired, setSessionExpired, resetResume, loadSample, updateSettings } = useResume();
  const [step, setStep] = useState(1);
  const [mobileView, setMobileView] = useState("edit");
  const [pages, setPages] = useState(1);
  const [confirmReset, setConfirmReset] = useState(false);

  const onHeight = useCallback((h) => {
    // The printed page loses ~28mm to top/bottom padding; approximate the page count.
    setPages(h <= PAGE_HEIGHT + 2 ? 1 : Math.ceil((h - 108) / 1017));
  }, []);

  const goTo = (n) => {
    setStep(Math.min(Math.max(n, 1), STEPS.length));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const Form = FORMS[step - 1];
  const isLast = step === STEPS.length;

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    resetResume();
    setConfirmReset(false);
    setStep(1);
  };

  const doExport = () => exportPDF(resumeData.personalInfo.fullName);

  return (
    <main className="builder">
      {sessionExpired && (
        <div className="banner no-print" role="status">
          <span>Your saved data was cleared after 1 hour of inactivity.</span>
          <button onClick={() => setSessionExpired(false)} aria-label="Dismiss">
            <X size={16} />
          </button>
        </div>
      )}

      {/* Mobile switcher */}
      <div className="mobile-switch no-print">
        <div className="segmented segmented--full">
          <button className={mobileView === "edit" ? "is-active" : ""} onClick={() => setMobileView("edit")}>
            <Pencil size={15} /> Edit
          </button>
          <button className={mobileView === "preview" ? "is-active" : ""} onClick={() => setMobileView("preview")}>
            <Eye size={15} /> Preview
          </button>
        </div>
      </div>

      <div className="builder__grid">
        {/* ───────── EDITOR ───────── */}
        <section className={`editor no-print ${mobileView === "preview" ? "is-hidden-mobile" : ""}`}>
          <ResumeScore onJump={goTo} />

          <div className="editor__card">
            <Stepper step={step} onChange={goTo} />

            <div className="editor__body">
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
                  <Form />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="editor__nav">
              <button className="ui-btn ui-btn--ghost" onClick={() => goTo(step - 1)} disabled={step === 1}>
                <ArrowLeft size={16} /> Back
              </button>
              {isLast ? (
                <button className="ui-btn ui-btn--accent" onClick={doExport}>
                  <Download size={16} /> Export PDF
                </button>
              ) : (
                <button className="ui-btn ui-btn--ink" onClick={() => goTo(step + 1)}>
                  Continue <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>

          <div className="editor__utility">
            <button onClick={loadSample}>
              <Sparkles size={14} /> Load sample content
            </button>
            <button onClick={handleReset} className={confirmReset ? "is-danger" : ""}>
              <RotateCcw size={14} /> {confirmReset ? "Click again to confirm" : "Start over"}
            </button>
          </div>
        </section>

        {/* ───────── PREVIEW ───────── */}
        <section className={`preview-col ${mobileView === "edit" ? "is-hidden-mobile" : ""}`}>
          <div className="preview-toolbar no-print">
            <div className="segmented" role="group" aria-label="Template">
              {TEMPLATES.map((t) => (
                <button key={t.key} className={resumeData.settings.template === t.key ? "is-active" : ""} onClick={() => updateSettings({ template: t.key })}>
                  {t.name}
                </button>
              ))}
            </div>
            <span className="page-badge" title="Estimated length when printed on A4">
              <FileText size={14} /> {pages} {pages === 1 ? "page" : "pages"}
            </span>
            <button className="ui-btn ui-btn--accent ui-btn--sm" onClick={doExport}>
              <Download size={15} /> Export PDF
            </button>
          </div>

          <div className="preview-stage">
            {isBlank(resumeData) && (
              <div className="preview-hint no-print">
                <strong>Your resume builds itself here</strong>
                Start typing on the left, or load sample content to see a finished example.
              </div>
            )}
            <ScaledPage className="preview-paper" onHeight={onHeight}>
              <ResumePreview data={resumeData} />
            </ScaledPage>
          </div>

          <p className="preview-note no-print">
            In the print dialog choose <b>Save as PDF</b>. Untick &ldquo;Headers and footers&rdquo; for a clean file. The PDF keeps real, selectable text so recruiters&rsquo; software can read it.
          </p>
        </section>
      </div>
    </main>
  );
};

export default Builder;
