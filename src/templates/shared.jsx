export const bulletLines = (text = "") =>
  text
    .split("\n")
    .map((l) => l.replace(/^\s*[•\-–—*·]\s*/, "").trim())
    .filter(Boolean);

export const cleanUrl = (u = "") => u.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
export const hrefFor = (u = "") => (/^https?:\/\//i.test(u) ? u : `https://${u}`);

export const dateRange = (start, end) => {
  if (start && end) return `${start} – ${end}`;
  return start || end || "";
};

/** Ordered list of contact items, each with the node to render. */
export const contactItems = (p) => {
  const items = [];
  if (p.email) items.push({ key: "email", node: <a href={`mailto:${p.email}`}>{p.email}</a> });
  if (p.phone) items.push({ key: "phone", node: <span>{p.phone}</span> });
  if (p.location) items.push({ key: "loc", node: <span>{p.location}</span> });
  if (p.linkedin)
    items.push({ key: "li", node: <a href={hrefFor(p.linkedin)}>{cleanUrl(p.linkedin)}</a> });
  if (p.website)
    items.push({ key: "web", node: <a href={hrefFor(p.website)}>{cleanUrl(p.website)}</a> });
  return items;
};

export const LEVEL_DOTS = { Beginner: 1, Intermediate: 2, Expert: 3 };

export const isBlank = (data) =>
  !data.personalInfo.fullName &&
  !data.summary &&
  data.experience.length === 0 &&
  data.education.length === 0 &&
  data.skills.length === 0;
