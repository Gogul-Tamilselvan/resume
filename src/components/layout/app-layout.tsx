'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarTrigger,
  SidebarRail,
} from '@/components/ui/sidebar';
import { ControlPanel } from '@/components/control-panel';
import { ResumePreview } from '@/components/resume-preview';
import { SectionEditor } from '@/components/section-editor';
import { Button } from '@/components/ui/button';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useSidebar } from '@/components/ui/sidebar'; // Corrected: Import useSidebar from its actual path

// This is a client component because useSidebar must be used within SidebarProvider
function CustomSidebarTrigger() {
  const { open, toggleSidebar } = useSidebar(); // Corrected: Access sidebar state via useSidebar
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleSidebar}
      className="fixed top-4 left-4 z-50 md:hidden" // Show on mobile, hide on md+
    >
      {open ? <PanelLeftClose /> : <PanelLeftOpen />}
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  );
}


export function AppLayout() {
  return (
    <SidebarProvider defaultOpen={true}> {/* Sidebar open by default on desktop */}
      <div className="flex min-h-screen">
        <Sidebar collapsible="icon" variant="sidebar" side="left">
          {/* SidebarRail is for desktop resizing, not strictly needed if width is fixed */}
          {/* <SidebarRail /> */}
          <ControlPanel />
        </Sidebar>
        <SidebarInset className="flex-1 flex flex-col"> {/* main content area */}
           <CustomSidebarTrigger /> {/* For mobile */}
          <ResumePreview />
        </SidebarInset>
      </div>
      <SectionEditor />
    </SidebarProvider>
  );
}
