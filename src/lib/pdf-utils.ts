
export const downloadResumeAsPdf = (resumeTitle?: string) => {
  const originalTitle = document.title;
  if (resumeTitle) {
    document.title = `${resumeTitle.replace(/\s+/g, '_')}.pdf`;
  }

  // Add a class to html and body to trigger print-specific styles
  document.documentElement.classList.add('print-active');
  document.body.classList.add('print-active');

  window.print();

  // Clean up: remove the class and restore original title
  document.documentElement.classList.remove('print-active');
  document.body.classList.remove('print-active');
  document.title = originalTitle;
};
