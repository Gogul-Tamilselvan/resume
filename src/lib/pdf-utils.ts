// This utility uses the browser's print functionality to generate a PDF.
// For more advanced PDF generation, a library like jsPDF would be needed.

export const downloadResumeAsPdf = (resumeTitle: string = "resume") => {
  // Temporarily change page title for better PDF filename (some browsers use it)
  const originalTitle = document.title;
  document.title = resumeTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  
  window.print();

  // Restore original title
  document.title = originalTitle;
};
