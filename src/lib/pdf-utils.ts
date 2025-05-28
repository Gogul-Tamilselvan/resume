
export const downloadResumeAsPdf = (resumeTitle?: string) => {
  const originalTitle = document.title;
  if (resumeTitle) {
    document.title = `${resumeTitle.replace(/\s+/g, '_')}.pdf`;
  }

  // Add a class to the body to trigger print-specific styles
  document.body.classList.add('print-active');

  window.print();

  // Clean up: remove the class and restore original title
  document.body.classList.remove('print-active');
  document.title = originalTitle;
};
