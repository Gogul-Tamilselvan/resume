
'use client';

import type { ExperienceEntry, Section } from '@/types/resume';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useResumeContext } from '@/contexts/resume-context';
import { PlusCircle, Trash2 } from 'lucide-react';

const experienceEntrySchema = z.object({
  id: z.string(),
  jobTitle: z.string().optional(),
  company: z.string().optional(),
  location: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  description: z.array(z.string()).optional(), // Array of strings, itself optional
});

const experienceSectionSchema = z.object({
  title: z.string().optional(),
  entries: z.array(experienceEntrySchema).optional(),
});

type ExperienceFormData = z.infer<typeof experienceSectionSchema>;

interface ExperienceFormProps {
  section: Section; // Contains id, title, and data (which is ExperienceEntry[])
}

export function ExperienceForm({ section }: ExperienceFormProps) {
  const { updateSection, setIsEditingSection } = useResumeContext();
  
  const { control, handleSubmit, formState: { errors } } = useForm<ExperienceFormData>({
    resolver: zodResolver(experienceSectionSchema),
    defaultValues: {
      title: section.title,
      entries: (section.data as ExperienceEntry[]).map(entry => ({
        ...entry,
        description: entry.description || [], // Ensure description is an array
      })),
    },
  });

  const { fields, append, remove, update } = useFieldArray({
    control,
    name: 'entries',
  });

  const onSubmit = (data: ExperienceFormData) => {
    const processedEntries = data.entries?.map(entry => ({
      ...entry,
      description: entry.description?.filter(d => d.trim() !== '') || [],
    })) || [];
    updateSection(section.id, processedEntries, data.title);
    setIsEditingSection(null);
  };
  
  const addDescriptionPoint = (entryIndex: number, pointIndex: number) => {
    const currentEntry = fields[entryIndex];
    const newDescription = [...(currentEntry.description || [])]; // Handle if description is undefined
    newDescription.splice(pointIndex + 1, 0, '');
    update(entryIndex, { ...currentEntry, description: newDescription });
  };

  const removeDescriptionPoint = (entryIndex: number, pointIndex: number) => {
    const currentEntry = fields[entryIndex];
    if (currentEntry.description && currentEntry.description.length > 0) { // Keep if only one point
      const newDescription = currentEntry.description.filter((_, i) => i !== pointIndex);
      // If last point is removed, keep an empty string to allow adding new one easily
      update(entryIndex, { ...currentEntry, description: newDescription.length > 0 ? newDescription : [''] });
    }
  };
  
  const updateDescriptionPoint = (entryIndex: number, pointIndex: number, value: string) => {
    const currentEntry = fields[entryIndex];
    const newDescription = [...(currentEntry.description || [])];
    newDescription[pointIndex] = value;
    update(entryIndex, { ...currentEntry, description: newDescription });
  };


  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <Label htmlFor="sectionTitle-experience">Section Title</Label>
        <Controller name="title" control={control} render={({ field }) => <Input id="sectionTitle-experience" {...field} />} />
        {errors.title && <p className="text-destructive text-sm">{errors.title.message}</p>}
      </div>

      {fields.map((field, index) => (
        <div key={field.id} className="p-4 border rounded-md space-y-3 relative">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 text-destructive hover:bg-destructive/10"
            onClick={() => remove(index)}
          >
            <Trash2 size={18} />
          </Button>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <Label htmlFor={`entries.${index}.jobTitle`}>Job Title</Label>
              <Controller name={`entries.${index}.jobTitle`} control={control} render={({ field }) => <Input {...field} />} />
              {errors.entries?.[index]?.jobTitle && <p className="text-destructive text-sm">{errors.entries[index]?.jobTitle?.message}</p>}
            </div>
            <div>
              <Label htmlFor={`entries.${index}.company`}>Company</Label>
              <Controller name={`entries.${index}.company`} control={control} render={({ field }) => <Input {...field} />} />
              {errors.entries?.[index]?.company && <p className="text-destructive text-sm">{errors.entries[index]?.company?.message}</p>}
            </div>
          </div>
          
          <div>
            <Label htmlFor={`entries.${index}.location`}>Location</Label>
            <Controller name={`entries.${index}.location`} control={control} render={({ field }) => <Input {...field} />} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <Label htmlFor={`entries.${index}.startDate`}>Start Date</Label>
              <Controller name={`entries.${index}.startDate`} control={control} render={({ field }) => <Input {...field} placeholder="e.g., Jan 2020" />} />
              {errors.entries?.[index]?.startDate && <p className="text-destructive text-sm">{errors.entries[index]?.startDate?.message}</p>}
            </div>
            <div>
              <Label htmlFor={`entries.${index}.endDate`}>End Date</Label>
              <Controller name={`entries.${index}.endDate`} control={control} render={({ field }) => <Input {...field} placeholder="e.g., Present or Dec 2022"/>} />
              {errors.entries?.[index]?.endDate && <p className="text-destructive text-sm">{errors.entries[index]?.endDate?.message}</p>}
            </div>
          </div>
          
          <div>
            <Label>Description Points</Label>
            {(field.description || ['']).map((descPoint, pointIndex) => (
              <div key={`${field.id}-desc-${pointIndex}`} className="flex items-center gap-2 mb-1">
                <Textarea
                  value={descPoint}
                  onChange={(e) => updateDescriptionPoint(index, pointIndex, e.target.value)}
                  rows={1}
                  className="min-h-[2.5rem]"
                />
                <Button type="button" variant="ghost" size="icon" onClick={() => addDescriptionPoint(index, pointIndex)}><PlusCircle size={16}/></Button>
                { (field.description?.length ?? 0) > 0 && ( // Show remove if there's at least one point
                    <Button type="button" variant="ghost" size="icon" className="text-destructive" onClick={() => removeDescriptionPoint(index, pointIndex)}><Trash2 size={16}/></Button>
                )}
              </div>
            ))}
             {errors.entries?.[index]?.description && <p className="text-destructive text-sm">{errors.entries[index]?.description?.message || errors.entries?.[index]?.description?.[0]?.message}</p>}
          </div>
        </div>
      ))}
      
      <Button type="button" variant="outline" onClick={() => append({ id: Math.random().toString(), jobTitle: '', company: '', startDate: '', endDate: '', description: [''] })}>
        <PlusCircle className="mr-2 h-4 w-4" /> Add Experience
      </Button>
      
      <div className="flex justify-end gap-2 mt-6">
        <Button type="button" variant="outline" onClick={() => setIsEditingSection(null)}>Cancel</Button>
        <Button type="submit">Save Experience</Button>
      </div>
    </form>
  );
}
