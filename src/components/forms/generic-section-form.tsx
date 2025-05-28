'use client';

import type { Section, CertificationEntry, LanguageEntry, CustomSectionEntry } from '@/types/resume';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useResumeContext } from '@/contexts/resume-context';
import { PlusCircle, Trash2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// Schemas for list-based generic sections
const certificationEntrySchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Certification name is required'),
  issuingOrganization: z.string().min(1, 'Issuing organization is required'),
  dateObtained: z.string().optional(),
  link: z.string().url('Must be a valid URL').optional().or(z.literal('')),
});

const languageEntrySchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Language name is required'),
  proficiency: z.enum(['Basic', 'Conversational', 'Fluent', 'Native']).optional(),
});

// Combined schema for the form
const genericSectionSchema = z.object({
  title: z.string().min(1, 'Section title is required'),
  content: z.string().optional(), // For summary or custom (text)
  entries: z.array(z.union([certificationEntrySchema, languageEntrySchema])).optional(), // For list-based sections
  customContentTitle: z.string().optional(), // For custom section 'title' within its data
});

type GenericFormData = z.infer<typeof genericSectionSchema>;

interface GenericSectionFormProps {
  section: Section;
}

export function GenericSectionForm({ section }: GenericSectionFormProps) {
  const { updateSection, setIsEditingSection } = useResumeContext();
  
  const defaultValues: Partial<GenericFormData> = { title: section.title };
  if (section.type === 'summary') {
    defaultValues.content = section.data as string;
  } else if (section.type === 'custom') {
    const customData = section.data as CustomSectionEntry; // It might be { title: '...', content: '...' } or just string
    if (typeof customData === 'object' && customData.content) {
       defaultValues.customContentTitle = customData.title; // If custom section data is an object with its own title
       defaultValues.content = customData.content;
    } else {
       defaultValues.content = customData as string; // If it's just a string for content
    }
  } else if (section.type === 'certifications' || section.type === 'languages') {
    defaultValues.entries = section.data as any[]; // Will be validated by specific array part
  }

  const { control, handleSubmit, formState: { errors } } = useForm<GenericFormData>({
    resolver: zodResolver(genericSectionSchema),
    defaultValues,
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'entries', // Works for certifications and languages
  });

  const onSubmit = (data: GenericFormData) => {
    let sectionData: any;
    if (section.type === 'summary') {
      sectionData = data.content;
    } else if (section.type === 'custom') {
      // If custom section data needs to be {title, content}
      // sectionData = { title: data.customContentTitle || section.title, content: data.content };
      // For simpler custom text section, just use content
      sectionData = { title: data.title, content: data.content } // Use outer title as section title, content as its data
    } else if (section.type === 'certifications' || section.type === 'languages') {
      sectionData = data.entries;
    }
    updateSection(section.id, sectionData, data.title);
    setIsEditingSection(null);
  };

  const renderListFields = () => {
    if (section.type !== 'certifications' && section.type !== 'languages') return null;

    return (
      <div className="space-y-4">
        {fields.map((field, index) => (
          <div key={field.id} className="p-3 border rounded-md space-y-2 relative">
            <Button type="button" variant="ghost" size="icon" className="absolute top-1 right-1 text-destructive" onClick={() => remove(index)}>
              <Trash2 size={16} />
            </Button>
            {section.type === 'certifications' && (
              <>
                <Controller name={`entries.${index}.name`} control={control} render={({ field: f }) => <div><Label>Certification Name</Label><Input {...f} /></div>} />
                {errors.entries?.[index]?.message && <p className="text-destructive text-sm">{(errors.entries[index] as any)?.name?.message}</p>}
                <Controller name={`entries.${index}.issuingOrganization`} control={control} render={({ field: f }) => <div><Label>Issuing Organization</Label><Input {...f} /></div>} />
                {errors.entries?.[index]?.message && <p className="text-destructive text-sm">{(errors.entries[index] as any)?.issuingOrganization?.message}</p>}
                <Controller name={`entries.${index}.dateObtained`} control={control} render={({ field: f }) => <div><Label>Date Obtained (Optional)</Label><Input {...f} placeholder="e.g., Jan 2023"/></div>} />
                <Controller name={`entries.${index}.link`} control={control} render={({ field: f }) => <div><Label>Link (Optional)</Label><Input {...f} placeholder="https://credential.link"/></div>} />
                {errors.entries?.[index]?.message && <p className="text-destructive text-sm">{(errors.entries[index] as any)?.link?.message}</p>}
              </>
            )}
            {section.type === 'languages' && (
              <>
                <Controller name={`entries.${index}.name`} control={control} render={({ field: f }) => <div><Label>Language</Label><Input {...f} /></div>} />
                 {errors.entries?.[index]?.message && <p className="text-destructive text-sm">{(errors.entries[index] as any)?.name?.message}</p>}
                <Controller
                  name={`entries.${index}.proficiency`}
                  control={control}
                  render={({ field: f }) => (
                    <div>
                      <Label>Proficiency (Optional)</Label>
                      <Select onValueChange={f.onChange} defaultValue={f.value}>
                        <SelectTrigger><SelectValue placeholder="Select proficiency" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Basic">Basic</SelectItem>
                          <SelectItem value="Conversational">Conversational</SelectItem>
                          <SelectItem value="Fluent">Fluent</SelectItem>
                          <SelectItem value="Native">Native</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                />
              </>
            )}
          </div>
        ))}
        <Button type="button" variant="outline" onClick={() => {
            const newEntryDefaults = section.type === 'certifications' 
                ? { id: Math.random().toString(), name: '', issuingOrganization: '' } 
                : { id: Math.random().toString(), name: '' };
            append(newEntryDefaults);
        }}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Entry
        </Button>
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="sectionTitle-generic">Section Title</Label>
        <Controller name="title" control={control} render={({ field }) => <Input id="sectionTitle-generic" {...field} />} />
        {errors.title && <p className="text-destructive text-sm">{errors.title.message}</p>}
      </div>

      {(section.type === 'summary' || section.type === 'custom') && (
        <div>
          {section.type === 'custom' && (
             <div>
                <Label htmlFor="customContentTitle">Content Title (Optional, if different from section title)</Label>
                <Controller name="customContentTitle" control={control} render={({ field }) => <Input id="customContentTitle" {...field} />} />
            </div>
          )}
          <Label htmlFor="content">{section.type === 'summary' ? 'Summary Text' : 'Content'}</Label>
          <Controller
            name="content"
            control={control}
            render={({ field }) => <Textarea id="content" {...field} rows={section.type === 'summary' ? 5 : 8} />}
          />
          {errors.content && <p className="text-destructive text-sm">{errors.content.message}</p>}
        </div>
      )}

      {renderListFields()}
      
      <div className="flex justify-end gap-2 mt-6">
        <Button type="button" variant="outline" onClick={() => setIsEditingSection(null)}>Cancel</Button>
        <Button type="submit">Save {section.title}</Button>
      </div>
    </form>
  );
}
