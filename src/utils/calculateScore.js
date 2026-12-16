const hasText = (v) => typeof v === "string" && v.trim().length > 0;

/**
 * Scores a resume out of 100. Every check returns an actionable hint so the UI
 * can tell the person exactly what to do next.
 */
export const calculateScore = (data) => {
  const p = data.personalInfo;
  const exp = data.experience || [];

  const checks = [
    {
      label: "Contact details complete",
      points: 10,
      hint: "Add your full name, email and phone number.",
      step: 1,
      pass: hasText(p.fullName) && hasText(p.email) && hasText(p.phone)
    },
    {
      label: "Headline & online presence",
      points: 5,
      hint: "Add a job title and a LinkedIn or portfolio link.",
      step: 1,
      pass: hasText(p.jobTitle) && (hasText(p.linkedin) || hasText(p.website))
    },
    {
      label: "Professional summary (50+ characters)",
      points: 15,
      hint: "Write 2–3 sentences covering your experience and your strongest result.",
      step: 2,
      pass: hasText(data.summary) && data.summary.trim().length > 50
    },
    {
      label: "Work experience added",
      points: 20,
      hint: "Add at least one position with your key responsibilities.",
      step: 3,
      pass: exp.length > 0
    },
    {
      label: "Multiple roles listed",
      points: 10,
      hint: "Add a second role to show career progression.",
      step: 3,
      pass: exp.length > 1
    },
    {
      label: "Measurable achievements",
      points: 15,
      hint: "Put numbers in your bullets — %, revenue, users, time saved.",
      step: 3,
      pass: exp.some((e) => /\d/.test(e.description || ""))
    },
    {
      label: "Education listed",
      points: 10,
      hint: "Add your highest qualification.",
      step: 4,
      pass: (data.education || []).length > 0
    },
    {
      label: "At least 5 skills",
      points: 15,
      hint: "List 5 or more skills that match the roles you want.",
      step: 5,
      pass: (data.skills || []).length >= 5
    }
  ];

  const breakdown = checks.map(({ label, points, hint, step, pass }) => ({
    label,
    points,
    hint,
    step,
    status: pass
  }));

  const score = breakdown.reduce((sum, c) => sum + (c.status ? c.points : 0), 0);
  return { score, breakdown };
};

export const scoreTier = (score) => {
  if (score >= 90) return { label: "Excellent", tone: "ok" };
  if (score >= 70) return { label: "Strong", tone: "ok" };
  if (score >= 40) return { label: "Getting there", tone: "warn" };
  return { label: "Just started", tone: "bad" };
};
