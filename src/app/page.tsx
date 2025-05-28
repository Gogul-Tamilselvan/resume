'use client';

import { ResumeProvider } from '@/contexts/resume-context';
import { AppLayout } from '@/components/layout/app-layout';
import { TooltipProvider } from "@/components/ui/tooltip"; // Already part of SidebarProvider, but safe to add

export default function ResumeFlowPage() {
  return (
    <ResumeProvider>
      <TooltipProvider>
        <AppLayout />
      </TooltipProvider>
    </ResumeProvider>
  );
}
