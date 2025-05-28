'use client';

import type { EducationEntry, Section } from '@/types/resume';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useResumeContext } from '@/contexts/resume-context';
import { PlusCircle, Trash2 } from 'lucide-react';

const educationEntrySchema = z.object({
  id: z.string(),
  degree: z.string().min(1, 'Degree is required'),
  institution: z.string().min(1, 'Institution name is required'),
  location: z.string().optional(),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required (or "Present")'),
  description: z.array(z.string()).optional(), // Optional array of description points
});

const educationSectionSchema = z.object({
  title: z.string().min(1, "Section title is required"),
  entries: z.array(educationEntrySchema),
});

type EducationFormData = z.infer<typeof educationSectionSchema>;

interface EducationFormProps {
  section: Section;
}

export function EducationForm({ section }: EducationFormProps) {
  const { updateSection, setIsEditingSection } = useResumeContext();
  
  const { control, handleSubmit, watch, setValue, formState: { errors } } = useForm<EducationFormData>({
    resolver: zodResolver(educationSectionSchema),
    defaultValues: {
      title: section.title,
      entries: (section.data as EducationEntry[]).map(entry => ({
        ...entry,
        description: entry.description || [], // Ensure description is an array
      })),
    },
  });

  const { fields, append, remove, update } = useFieldArray({
    control,
    name: 'entries',
  });

  const onSubmit = (data: EducationFormData) => {
    const processedData = data.entries.map(entry => ({
      ...entry,
      description: entry.description?.filter(d => d.trim() !== ''), // Filter out empty description points
    }));
    updateSection(section.id, processedData, data.title);
    setIsEditingSection(null);
  };

  const addDescriptionPoint = (entryIndex: number, pointIndex: number) => {
    const entry = watch(`entries.${entryIndex}`);
    const newDescription = [...(entry.description || [])];
    newDescription.splice(pointIndex + 1, 0, '');
    setValue(`entries.${entryIndex}.description`, newDescription);
  };

  const removeDescriptionPoint = (entryIndex: number, pointIndex: number) => {
    const entry = watch(`entries.${entryIndex}`);
    if (entry.description && entry.description.length > 0) {
      const newDescription = entry.description.filter((_, i) => i !== pointIndex);
      setValue(`entries.${entryIndex}.description`, newDescription.length > 0 ? newDescription : ['']); // Keep at least one empty string if all removed.
    }
  };
  
  const updateDescriptionPoint = (entryIndex: number, pointIndex: number, value: string) => {
    const entry = watch(`entries.${entryIndex}`);
    const newDescription = [...(entry.description || [])];
    newDescription[pointIndex] = value;
    setValue(`entries.${entryIndex}.description`, newDescription);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <Label htmlFor="sectionTitle-education">Section Title</Label>
        <Controller name="title" control={control} render={({ field }) => <Input id="sectionTitle-education" {...field} />} />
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
              <Label htmlFor={`entries.${index}.degree`}>Degree/Certificate</Label>
              <Controller name={`entries.${index}.degree`} control={control} render={({ field }) => <Input {...field} />} />
              {errors.entries?.[index]?.degree && <p className="text-destructive text-sm">{errors.entries[index]?.degree?.message}</p>}
            </div>
            <div>
              <Label htmlFor={`entries.${index}.institution`}>Institution</Label>
              <Controller name={`entries.${index}.institution`} control={control} render={({ field }) => <Input {...field} />} />
              {errors.entries?.[index]?.institution && <p className="text-destructive text-sm">{errors.entries[index]?.institution?.message}</p>}
            </div>
          </div>
          
          <div>
            <Label htmlFor={`entries.${index}.location`}>Location</Label>
            <Controller name={`entries.${index}.location`} control={control} render={({ field }) => <Input {...field} />} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <Label htmlFor={`entries.${index}.startDate`}>Start Date</Label>
              <Controller name={`entries.${index}.startDate`} control={control} render={({ field }) => <Input {...field} placeholder="e.g., Sep 2016" />} />
              {errors.entries?.[index]?.startDate && <p className="text-destructive text-sm">{errors.entries[index]?.startDate?.message}</p>}
            </div>
            <div>
              <Label htmlFor={`entries.${index}.endDate`}>End Date / Expected</Label>
              <Controller name={`entries.${index}.endDate`} control={control} render={({ field }) => <Input {...field} placeholder="e.g., May 2020 or Present"/>} />
              {errors.entries?.[index]?.endDate && <p className="text-destructive text-sm">{errors.entries[index]?.endDate?.message}</p>}
            </div>
          </div>
          
          <div>
            <Label>Additional Information (Optional)</Label>
            {(watch(`entries.${index}.description`) || ['']).map((descPoint, pointIndex) => (
              <div key={`${field.id}-desc-${pointIndex}`} className="flex items-center gap-2 mb-1">
                 <Textarea
                  value={descPoint}
                  onChange={(e) => updateDescriptionPoint(index, pointIndex, e.target.value)}
                  rows={1}
                  className="min-h-[2.5rem]"
                  placeholder="e.g., Relevant coursework, GPA, honors"
                />
                <Button type="button" variant="ghost" size="icon" onClick={() => addDescriptionPoint(index, pointIndex)}><PlusCircle size={16}/></Button>
                { (watch(`entries.${index}.description`)?.length ?? 0) > 0 && (
                    <Button type="button" variant="ghost" size="icon" className="text-destructive" onClick={() => removeDescriptionPoint(index, pointIndex)}><Trash2 size={16}/></Button>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
      
      <Button type="button" variant="outline" onClick={() => append({ id: Math.random().toString(), degree: '', institution: '', startDate: '', endDate: '', description: [''] })}>
        <PlusCircle className="mr-2 h-4 w-4" /> Add Education
      </Button>
      
      <div className="flex justify-end gap-2 mt-6">
        <Button type="button" variant="outline" onClick={() => setIsEditingSection(null)}>Cancel</Button>
        <Button type="submit">Save Education</Button>
      </div>
    </form>
  );
}
