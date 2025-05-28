
'use client';

import React from 'react';
import { useResumeContext } from '@/contexts/resume-context';
import { Button, buttonVariants } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { templates } from '@/components/templates';
import { Logo } from '@/components/icons/logo';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SECTION_CONFIG, SectionType } from '@/types/resume';
import { Upload, Download, FileText, Edit2, Trash2, PlusCircle, Settings, Palette } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from "@/lib/utils";
import { useReactToPrint } from 'react-to-print';

export function ControlPanel() {
  const {
    resumeData,
    setResumeData,
    selectedTemplateId,
    setSelectedTemplateId,
    addSection,
    deleteSection,
    setIsEditingSection,
    updateSectionTitle,
    resumePreviewRef, // Consume ref from context
  } = useResumeContext();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleImportJson = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedData = JSON.parse(e.target?.result as string);
          setResumeData(importedData); 
          setSelectedTemplateId(importedData.meta?.templateId || templates[0].id);
          toast({ title: "Success", description: "Resume data imported." });
        } catch (error) {
          console.error('Failed to parse JSON:', error);
          toast({ title: "Error", description: "Failed to import JSON. Invalid file format.", variant: "destructive" });
        }
      };
      reader.readAsText(file);
      if(fileInputRef.current) fileInputRef.current.value = ""; 
    }
  };

  const handleExportJson = () => {
    const jsonString = JSON.stringify(resumeData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resumeData.meta.title.replace(/\s+/g, '_') || 'resume'}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({ title: "Success", description: "Resume data exported as JSON." });
  };

  const handlePrint = useReactToPrint({
    content: () => resumePreviewRef.current,
    documentTitle: resumeData.meta.title || 'resume',
    onAfterPrint: () => {
      toast({ title: "Info", description: "Printing process completed." });
    },
    removeAfterPrint: true, 
  });

  const handleDownloadPdf = () => {
    if (resumePreviewRef.current) {
      toast({ title: "Processing PDF", description: "Your resume is being prepared..." });
      // Defer the call to handlePrint slightly
      setTimeout(() => {
        if (resumePreviewRef.current) { // Re-check the ref
          handlePrint();
        } else {
          toast({ title: "Error", description: "Resume content became unavailable before printing.", variant: "destructive" });
        }
      }, 0);
    } else {
      toast({ title: "Error", description: "Resume content not found. Cannot print.", variant: "destructive" });
    }
  };

  const handleEditSection = (sectionId: string) => {
    const sectionToEdit = resumeData.sections.find(sec => sec.id === sectionId);
    if (sectionToEdit) {
      setIsEditingSection(sectionToEdit);
    }
  };
  
  const handleEditPersonalInfo = () => {
    setIsEditingSection({ 
      id: 'personal_info', 
      type: 'personal_info' as any, 
      title: 'Personal Information', 
      data: resumeData.personalInfo 
    });
  };

  const handleAddSection = (type: SectionType) => {
    addSection(type);
  };

  return (
    <div className="flex flex-col h-full p-1">
      <div className="p-3 border-b border-sidebar-border">
        <Logo />
      </div>

      <ScrollArea className="flex-1">
        <div className="p-3 space-y-6">
          {/* File Operations */}
          <Accordion type="single" collapsible defaultValue="item-1">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-sm font-medium hover:no-underline">
                <div className="flex items-center gap-2"><FileText size={16}/> File Operations</div>
              </AccordionTrigger>
              <AccordionContent className="space-y-2 pt-2">
                <Button variant="outline" size="sm" className="w-full justify-start gap-2" onClick={() => fileInputRef.current?.click()}>
                  <Upload size={16} /> Import JSON
                </Button>
                <input type="file" ref={fileInputRef} accept=".json" onChange={handleImportJson} className="hidden" />
                <Button variant="outline" size="sm" className="w-full justify-start gap-2" onClick={handleExportJson}>
                  <Download size={16} /> Export JSON
                </Button>
                <Button variant="default" size="sm" className="w-full justify-start gap-2" onClick={handleDownloadPdf}>
                  <FileText size={16} /> Download PDF
                </Button>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Template Selection */}
           <Accordion type="single" collapsible defaultValue="item-2">
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-sm font-medium hover:no-underline">
                <div className="flex items-center gap-2"><Palette size={16}/> Template</div>
              </AccordionTrigger>
              <AccordionContent className="space-y-2 pt-2">
                <Label htmlFor="template-select">Choose a Template</Label>
                <Select value={selectedTemplateId} onValueChange={setSelectedTemplateId}>
                  <SelectTrigger id="template-select">
                    <SelectValue placeholder="Select template" />
                  </SelectTrigger>
                  <SelectContent>
                    {templates.map(template => (
                      <SelectItem key={template.id} value={template.id}>
                        {template.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  {templates.find(t => t.id === selectedTemplateId)?.description}
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Resume Meta */}
           <Accordion type="single" collapsible>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-sm font-medium hover:no-underline">
                <div className="flex items-center gap-2"><Settings size={16}/> Resume Settings</div>
              </AccordionTrigger>
              <AccordionContent className="space-y-2 pt-2">
                <div>
                  <Label htmlFor="resume-title">Resume Title (for filename)</Label>
                  <Input 
                    id="resume-title" 
                    value={resumeData.meta.title} 
                    onChange={(e) => setResumeData(prev => ({...prev, meta: {...prev.meta, title: e.target.value}}))}
                    placeholder="e.g., John Doe - Software Engineer"
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Sections Management */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium flex items-center gap-2"><Edit2 size={16}/> Resume Content</h3>
            {/* Personal Info - always present */}
            <div className="flex items-center justify-between p-2 border rounded-md bg-card">
              <span className="text-sm font-medium">Personal Information</span>
              <Button variant="ghost" size="icon" onClick={handleEditPersonalInfo} className="h-7 w-7">
                <Edit2 size={16} />
              </Button>
            </div>

            {resumeData.sections.map(section => (
              <div key={section.id} className="p-2 border rounded-md bg-card group">
                <div className="flex items-center justify-between">
                    <Input 
                        value={section.title}
                        onChange={(e) => updateSectionTitle(section.id, e.target.value)}
                        className="text-sm font-medium border-none focus-visible:ring-1 focus-visible:ring-ring flex-grow h-8"
                    />
                  <div className="flex items-center">
                    <Button variant="ghost" size="icon" onClick={() => handleEditSection(section.id)} className="h-7 w-7">
                      <Edit2 size={16} />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => deleteSection(section.id)} className="h-7 w-7 text-destructive hover:bg-destructive/10">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            
             <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="add-section">
                 <AccordionTrigger
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "w-full justify-start gap-2 hover:no-underline data-[state=closed]:justify-between data-[state=open]:justify-start"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <PlusCircle size={16} /> Add Section
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pt-2 space-y-1">
                  {Object.entries(SECTION_CONFIG).map(([type, config]) => (
                    <Button
                      key={type}
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start"
                      onClick={() => handleAddSection(type as SectionType)}
                    >
                      {config.defaultTitle}
                    </Button>
                  ))}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
