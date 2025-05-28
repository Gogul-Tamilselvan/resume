
'use client';

import { useResumeContext } from '@/contexts/resume-context';
import { getTemplateById, templates } from '@/components/templates';
import { Card, CardContent } from '@/components/ui/card';

export function ResumePreview() {
  const { resumeData, selectedTemplateId, resumePreviewRef } = useResumeContext(); // Get ref from context

  const CurrentTemplate = getTemplateById(selectedTemplateId)?.component || getTemplateById(templates[0].id)!.component;

  return (
    <div className="flex-1 p-4 lg:p-8 bg-background overflow-y-auto h-full resume-preview-wrapper">
      <Card className="shadow-lg max-w-[210mm] mx-auto print:shadow-none print:border-none" id="resume-preview-container">
        <CardContent className="p-0 print:p-0">
          {/* The div below with id="resume-preview" is targeted for printing */}
          <div id="resume-preview" ref={resumePreviewRef}> {/* Attach ref here */}
            <CurrentTemplate data={resumeData} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
