import { User, AlignLeft, Briefcase, GraduationCap, Sparkles, Palette } from "lucide-react";

export const STEPS = [
  { key: "personal", label: "Personal", icon: User },
  { key: "summary", label: "Summary", icon: AlignLeft },
  { key: "experience", label: "Experience", icon: Briefcase },
  { key: "education", label: "Education", icon: GraduationCap },
  { key: "skills", label: "Skills", icon: Sparkles },
  { key: "design", label: "Design", icon: Palette }
];

const filled = (v) => typeof v === "string" && v.trim().length > 0;

export const isStepComplete = (key, data) => {
  switch (key) {
    case "personal":
      return filled(data.personalInfo.fullName) && filled(data.personalInfo.email) && filled(data.personalInfo.phone);
    case "summary":
      return filled(data.summary) && data.summary.trim().length > 50;
    case "experience":
      return data.experience.length > 0;
    case "education":
      return data.education.length > 0;
    case "skills":
      return data.skills.length >= 5;
    default:
      return false;
  }
};
