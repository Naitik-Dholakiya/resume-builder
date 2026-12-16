import { createContext, useState, useEffect, useCallback } from "react";
import { defaultResumeData, hydrateResume, sampleResume } from "../utils/resumeDefaults";

// eslint-disable-next-line react-refresh/only-export-components
export const ResumeContext = createContext(null);

const ONE_HOUR = 60 * 60 * 1000;
const ACTIVITY_THROTTLE = 15 * 1000;

const readSession = () => {
  try {
    const savedData = localStorage.getItem("resumeData");
    const lastActive = localStorage.getItem("lastActive");

    if (savedData && lastActive) {
      if (Date.now() - parseInt(lastActive, 10) > ONE_HOUR) {
        localStorage.removeItem("resumeData");
        localStorage.removeItem("lastActive");
        return { data: hydrateResume(defaultResumeData), expired: true };
      }
      return { data: hydrateResume(JSON.parse(savedData)), expired: false };
    }
  } catch {
    /* corrupted or unavailable storage – fall through to defaults */
  }
  return { data: hydrateResume(defaultResumeData), expired: false };
};

export const ResumeProvider = ({ children }) => {
  const [initial] = useState(readSession);
  const [resumeData, setResumeData] = useState(initial.data);
  const [sessionExpired, setSessionExpired] = useState(initial.expired);

  // Auto-save
  useEffect(() => {
    try {
      localStorage.setItem("resumeData", JSON.stringify(resumeData));
    } catch {
      /* storage full / blocked */
    }
  }, [resumeData]);

  // Track activity (throttled so we don't hammer localStorage on every mouse move)
  useEffect(() => {
    let last = 0;
    const touch = () => {
      const now = Date.now();
      if (now - last < ACTIVITY_THROTTLE) return;
      last = now;
      try {
        localStorage.setItem("lastActive", now.toString());
      } catch {
        /* ignore */
      }
    };
    const events = ["mousemove", "keydown", "click", "scroll", "touchstart"];
    events.forEach((e) => window.addEventListener(e, touch, { passive: true }));
    touch();
    return () => events.forEach((e) => window.removeEventListener(e, touch));
  }, []);

  const updateSettings = useCallback(
    (patch) => setResumeData((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } })),
    []
  );

  const resetResume = useCallback(
    () => setResumeData((prev) => ({ ...hydrateResume(defaultResumeData), settings: prev.settings })),
    []
  );

  const loadSample = useCallback(
    () => setResumeData((prev) => ({ ...hydrateResume(sampleResume), settings: prev.settings })),
    []
  );

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        setResumeData,
        updateSettings,
        resetResume,
        loadSample,
        sessionExpired,
        setSessionExpired
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};
