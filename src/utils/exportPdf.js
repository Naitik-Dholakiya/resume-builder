/**
 * Exports the resume through the browser's print engine. Unlike canvas-based
 * exporters this keeps real, selectable text and live links in the PDF, which
 * is exactly what applicant tracking systems need to parse it.
 */
export const exportPDF = (fullName) => {
  const previousTitle = document.title;
  const safeName = (fullName || "My").trim();
  document.title = `${safeName} - Resume`;

  const restore = () => {
    document.title = previousTitle;
    window.removeEventListener("afterprint", restore);
  };
  window.addEventListener("afterprint", restore);
  window.print();
};
