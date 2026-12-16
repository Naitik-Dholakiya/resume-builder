import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, BadgeCheck, ChevronDown, FileDown, Gauge, LayoutTemplate, Lock, Route, ShieldCheck, Sparkles, Wand2
} from "lucide-react";
import ResumePreview from "../components/preview/ResumePreview";
import ScaledPage from "../components/common/ScaledPage";
import { useResume } from "../hooks/useResume";
import { TEMPLATES, sampleResume } from "../utils/resumeDefaults";

const fade = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
};

const FAQ = [
  {
    q: "What makes a resume “ATS-friendly”?",
    a: "Applicant tracking systems read text, not pictures. That means a clean single-flow layout, standard section names, real selectable text and no skill bars, icons or images carrying important information. Every template here follows those rules, and the PDF export keeps live text."
  },
  {
    q: "Is my information stored anywhere?",
    a: "Only in your own browser (local storage). Nothing is uploaded to a server. For privacy, saved data is cleared after one hour of inactivity."
  },
  {
    q: "How do I download my resume as a PDF?",
    a: "Click Export PDF, then choose “Save as PDF” as the destination in the print dialog. Untick “Headers and footers” for a perfectly clean A4 file."
  },
  {
    q: "Does it cost anything?",
    a: "No. There is no sign-up, no watermark and no paywall."
  }
];

const Landing = () => {
  const navigate = useNavigate();
  const { updateSettings } = useResume();

  const pickTemplate = (key) => {
    updateSettings({ template: key });
    navigate("/builder");
  };

  return (
    <div className="landing">
      {/* ───────── HERO ───────── */}
      <section className="hero">
        <div className="container-x hero__grid">
          <motion.div className="hero__copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <span className="eyebrow">
              <span className="eyebrow__dot" /> Free · No sign-up · No watermark
            </span>
            <h1>
              A resume that gets <em>read</em>, not rejected.
            </h1>
            <p className="hero__lead">
              Build a polished, ATS-friendly resume in minutes. Guided steps, a live strength score and designer templates — exported as a clean PDF that hiring software can actually parse.
            </p>
            <div className="hero__cta">
              <Link to="/builder" className="ui-btn ui-btn--ink ui-btn--lg">
                Build my resume <ArrowRight size={18} />
              </Link>
              <a href="#templates" className="ui-btn ui-btn--outline ui-btn--lg">
                See templates
              </a>
            </div>
            <ul className="hero__checks">
              <li>
                <BadgeCheck size={16} /> Real, selectable text
              </li>
              <li>
                <BadgeCheck size={16} /> A4 print-perfect
              </li>
              <li>
                <BadgeCheck size={16} /> Private by design
              </li>
            </ul>
          </motion.div>

          <motion.div className="hero__visual" initial={{ opacity: 0, y: 30, rotate: 0 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
            <div className="hero-mock">
              <ScaledPage>
                <ResumePreview id="hero-resume" data={sampleResume} />
              </ScaledPage>
            </div>
            <div className="float-chip float-chip--score">
              <div className="float-chip__ring"><span>100</span></div>
              <div>
                <strong>Resume score</strong>
                <span>Excellent</span>
              </div>
            </div>
            <div className="float-chip float-chip--ats">
              <ShieldCheck size={18} />
              <div>
                <strong>ATS check</strong>
                <span>Parses cleanly</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───────── STATS ───────── */}
      <section className="stats">
        <div className="container-x stats__grid">
          {[
            ["100-pt", "live resume score"],
            ["3", "ATS-safe templates"],
            ["6", "guided steps"],
            ["0", "accounts required"]
          ].map(([n, l]) => (
            <div key={l}>
              <strong>{n}</strong>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── FEATURES ───────── */}
      <section id="features" className="section">
        <div className="container-x">
          <motion.div className="section__head" {...fade}>
            <span className="kicker">Features</span>
            <h2>Everything you need to stand out. Nothing you don&rsquo;t.</h2>
            <p>Designed around how recruiters skim and how applicant tracking systems parse.</p>
          </motion.div>

          <div className="bento">
            <motion.article className="bento__card bento__card--lg" {...fade}>
              <div className="bento__icon">
                <Gauge size={20} />
              </div>
              <h3>Real-time resume score</h3>
              <p>Every field you fill lifts your score, and the builder tells you the single next thing to improve — from adding metrics to tightening your summary.</p>
              <div className="mini-score">
                {[
                  ["Contact details", "+10", true],
                  ["Professional summary", "+15", true],
                  ["Measurable achievements", "+15", true],
                  ["At least 5 skills", "+15", false]
                ].map(([l, p, ok]) => (
                  <div key={l} className={ok ? "ok" : ""}>
                    <span>{ok ? "✓" : "○"}</span>
                    {l}
                    <em>{p}</em>
                  </div>
                ))}
              </div>
            </motion.article>

            <motion.article className="bento__card" {...fade}>
              <div className="bento__icon">
                <Route size={20} />
              </div>
              <h3>Guided, six-step builder</h3>
              <p>Personal, summary, experience, education, skills, design — with prompts and examples at every step.</p>
            </motion.article>

            <motion.article className="bento__card" {...fade}>
              <div className="bento__icon">
                <LayoutTemplate size={20} />
              </div>
              <h3>Designer templates</h3>
              <p>Switch layout, accent colour and spacing in one click. Your content never moves.</p>
            </motion.article>

            <motion.article className="bento__card" {...fade}>
              <div className="bento__icon">
                <FileDown size={20} />
              </div>
              <h3>Text-based PDF export</h3>
              <p>Unlike screenshot-style exporters, links stay clickable and every word stays selectable and searchable.</p>
            </motion.article>

            <motion.article className="bento__card" {...fade}>
              <div className="bento__icon">
                <Lock size={20} />
              </div>
              <h3>Private by design</h3>
              <p>No account, no upload. Your details stay in your browser.</p>
            </motion.article>
          </div>
        </div>
      </section>

      {/* ───────── TEMPLATES ───────── */}
      <section id="templates" className="section section--tint">
        <div className="container-x">
          <motion.div className="section__head" {...fade}>
            <span className="kicker">Templates</span>
            <h2>Pick a look. Make it yours.</h2>
            <p>Three layouts, six accent colours, unlimited switching. Click any template to start with it.</p>
          </motion.div>

          <div className="showcase">
            {TEMPLATES.map((t) => (
              <motion.button key={t.key} className="showcase__card" onClick={() => pickTemplate(t.key)} {...fade}>
                <div className="showcase__paper">
                  <ScaledPage>
                    <ResumePreview id={`showcase-${t.key}`} data={sampleResume} overrideSettings={{ template: t.key, accent: t.key === "executive" ? "#9f1d3d" : t.key === "minimal" ? "#0f766e" : "#2150e8" }} />
                  </ScaledPage>
                </div>
                <div className="showcase__meta">
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.blurb}</span>
                  </div>
                  <span className="showcase__go">
                    <ArrowRight size={16} />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── HOW IT WORKS ───────── */}
      <section id="how" className="section">
        <div className="container-x">
          <motion.div className="section__head" {...fade}>
            <span className="kicker">How it works</span>
            <h2>From blank page to interview-ready in three moves.</h2>
          </motion.div>

          <div className="steps3">
            {[
              [Wand2, "Fill in the guided steps", "Answer simple prompts. Load sample content any time to see what great looks like."],
              [Sparkles, "Watch your score climb", "Follow the live suggestions until your resume reads as strong as it looks."],
              [FileDown, "Export & apply", "Save as a text-based A4 PDF and send it with confidence."]
            ].map(([Icon, title, text], i) => (
              <motion.div key={title} className="steps3__item" {...fade} transition={{ ...fade.transition, delay: i * 0.08 }}>
                <span className="steps3__num">{String(i + 1).padStart(2, "0")}</span>
                <div className="bento__icon">
                  <Icon size={20} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section id="faq" className="section section--tint">
        <div className="container-x container-x--narrow">
          <motion.div className="section__head" {...fade}>
            <span className="kicker">FAQ</span>
            <h2>Good questions.</h2>
          </motion.div>
          <div className="faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <ChevronDown size={18} />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="cta">
        <div className="container-x">
          <motion.div className="cta__box" {...fade}>
            <h2>Your next interview starts with a better resume.</h2>
            <p>It takes about ten minutes. No account needed.</p>
            <Link to="/builder" className="ui-btn ui-btn--light ui-btn--lg">
              Build my resume <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
