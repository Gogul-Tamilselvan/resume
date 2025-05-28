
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
import { Textarea } from '@/components/ui/textarea'; // Added for JSON text import
import { SECTION_CONFIG, SectionType } from '@/types/resume';
import { Upload, Download, FileText, Edit2, Trash2, PlusCircle, Settings, Palette, Info, Copy, ClipboardPaste } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from "@/lib/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

// Removed unused downloadResumeAsPdf import as react-to-print is not being used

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
  } = useResumeContext();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [jsonText, setJsonText] = React.useState(''); // State for pasted JSON text
  const { toast } = useToast();

  const handleImportJsonFromFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedData = JSON.parse(e.target?.result as string);
          setResumeData(importedData);
          setSelectedTemplateId(importedData.meta?.templateId || templates[0].id);
          toast({ title: "Success", description: "Resume data imported from file." });
        } catch (error) {
          console.error('Failed to parse JSON from file:', error);
          toast({ title: "Error", description: "Failed to import JSON from file. Invalid file format.", variant: "destructive" });
        }
      };
      reader.readAsText(file);
      if(fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleImportJsonFromText = () => {
    if (!jsonText.trim()) {
      toast({ title: "Error", description: "JSON text input is empty.", variant: "destructive" });
      return;
    }
    try {
      const importedData = JSON.parse(jsonText);
      setResumeData(importedData);
      setSelectedTemplateId(importedData.meta?.templateId || templates[0].id);
      toast({ title: "Success", description: "Resume data imported from text." });
      setJsonText(''); // Clear textarea after successful import
    } catch (error) {
      console.error('Failed to parse JSON from text:', error);
      toast({ title: "Error", description: "Failed to import JSON from text. Invalid format.", variant: "destructive" });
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

  const handleDownloadPdf = () => {
    // Reverted to window.print() as per previous request
    const originalTitle = document.title;
    if (resumeData.meta.title) {
      document.title = `${resumeData.meta.title.replace(/\s+/g, '_')}.pdf`;
    }
    document.documentElement.classList.add('print-active');
    document.body.classList.add('print-active');
    window.print();
    document.documentElement.classList.remove('print-active');
    document.body.classList.remove('print-active');
    document.title = originalTitle;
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

  const jsonFormatExample = `{
  "personalInfo": {
    "name": "Your Name",
    "title": "Your Title",
    "email": "your.email@example.com",
    "phone": "(123) 456-7890",
    "location": "City, State",
    "linkedin": "linkedin.com/in/yourprofile",
    "github": "github.com/yourusername",
    "website": "yourdomain.com",
    "avatar": "https://placehold.co/150x150.png"
  },
  "sections": [
    {
      "id": "unique-id-1",
      "type": "summary",
      "title": "Summary",
      "data": "Your summary text..."
    },
    {
      "id": "unique-id-2",
      "type": "experience",
      "title": "Experience",
      "data": [
        {
          "id": "exp-id-1",
          "jobTitle": "Software Engineer",
          "company": "Tech Co",
          "location": "San Francisco, CA",
          "startDate": "Jan 2020",
          "endDate": "Present",
          "description": ["Developed and maintained web applications..."]
        }
      ]
    },
    {
      "id": "unique-id-3",
      "type": "custom",
      "title": "My Custom Section",
      "data": {
        "content": "Details about my custom section..."
      }
    }
  ],
  "meta": {
    "templateId": "modern",
    "title": "My Awesome Resume"
  }
}`;

  const handleCopyJsonFormat = () => {
    navigator.clipboard.writeText(jsonFormatExample)
      .then(() => {
        toast({ title: "Success", description: "JSON format copied to clipboard." });
      })
      .catch(err => {
        console.error('Failed to copy JSON format:', err);
        toast({ title: "Error", description: "Failed to copy JSON format.", variant: "destructive" });
      });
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
                <div className="flex items-center gap-2"><FileText size={16}/> Import / Export</div>
              </AccordionTrigger>
              <AccordionContent className="space-y-4 pt-2">
                {/* Import from File */}
                <div>
                  <Label htmlFor="import-file-button" className="text-xs font-medium">Import from File</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Button id="import-file-button" variant="outline" size="sm" className="w-full justify-start gap-2" onClick={() => fileInputRef.current?.click()}>
                      <Upload size={16} /> Choose JSON File
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                          <Info size={16} />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="max-w-2xl">
                        <AlertDialogHeader>
                          <AlertDialogTitle>JSON Import Format Guide</AlertDialogTitle>
                          <AlertDialogDescription>
                            Your JSON file or pasted text should follow this general structure. Ensure section types and their data formats are compatible.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <ScrollArea className="max-h-[50vh] overflow-y-auto rounded-md border p-4 my-2">
                          <pre className="text-xs whitespace-pre-wrap break-all">{jsonFormatExample}</pre>
                        </ScrollArea>
                        <AlertDialogFooter>
                          <Button variant="outline" onClick={handleCopyJsonFormat} className="gap-2">
                             <Copy size={16} /> Copy Format
                          </Button>
                          <AlertDialogAction>Got it!</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                  <input type="file" ref={fileInputRef} accept=".json" onChange={handleImportJsonFromFile} className="hidden" />
                </div>

                {/* Import from Text */}
                <div>
                  <Label htmlFor="json-text-input" className="text-xs font-medium">Import from Pasted Text</Label>
                  <Textarea
                    id="json-text-input"
                    value={jsonText}
                    onChange={(e) => setJsonText(e.target.value)}
                    placeholder="Paste your resume JSON data here..."
                    rows={6}
                    className="mt-1 text-xs"
                  />
                  <Button variant="outline" size="sm" className="w-full justify-start gap-2 mt-2" onClick={handleImportJsonFromText}>
                    <ClipboardPaste size={16} /> Import from Text
                  </Button>
                </div>
                
                <hr className="my-2 border-sidebar-border" />

                {/* Export and Download */}
                <Button variant="outline" size="sm" className="w-full justify-start gap-2" onClick={handleExportJson}>
                  <Download size={16} /> Export as JSON
                </Button>
                <Button variant="default" size="sm" className="w-full justify-start gap-2" onClick={handleDownloadPdf}>
                  <FileText size={16} /> Download as PDF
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
                    "w-full justify-start gap-2 hover:no-underline data-[state=closed]:flex data-[state=closed]:justify-between data-[state=open]:justify-start" // ensured flex for closed state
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


    