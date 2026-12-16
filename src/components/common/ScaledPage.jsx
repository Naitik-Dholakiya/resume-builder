import { useLayoutEffect, useRef, useState } from "react";

export const PAGE_WIDTH = 794; // A4 @ 96dpi
export const PAGE_HEIGHT = 1123;

/**
 * Renders children at true A4 width and scales the whole page to fit its
 * container, so the preview is always an exact WYSIWYG of the PDF.
 */
const ScaledPage = ({ children, onHeight, maxScale = 1, className = "", style }) => {
  const wrapRef = useRef(null);
  const pageRef = useRef(null);
  const [scale, setScale] = useState(0.5);
  const [height, setHeight] = useState(PAGE_HEIGHT);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const page = pageRef.current;
    if (!wrap || !page) return;

    const measure = () => {
      const s = Math.min(maxScale, wrap.clientWidth / PAGE_WIDTH);
      setScale(s > 0 ? s : 0.5);
      const h = page.offsetHeight;
      setHeight(h);
      if (onHeight) onHeight(h);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    ro.observe(page);
    return () => ro.disconnect();
  }, [maxScale, onHeight]);

  return (
    <div
      ref={wrapRef}
      className={`scale-wrap ${className}`}
      style={{ width: "100%", height: height * scale, ...style }}
    >
      <div
        ref={pageRef}
        className="scale-page"
        style={{ width: PAGE_WIDTH, transform: `scale(${scale})`, transformOrigin: "top left" }}
      >
        {children}
      </div>
    </div>
  );
};

export default ScaledPage;
