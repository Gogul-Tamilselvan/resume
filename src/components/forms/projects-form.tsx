'use client';

import type { ProjectEntry, Section } from '@/types/resume';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useResumeContext } from '@/contexts/resume-context';
import { PlusCircle, Trash2 } from 'lucide-react';

const projectEntrySchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Project name is required'),
  description: z.array(z.string().min(1, "Description point cannot be empty")).min(1, 'At least one description point is required'),
  technologies: z.array(z.string()).optional(),
  link: z.string().url('Must be a valid URL (e.g., https://example.com)').optional().or(z.literal('')),
});

const projectsSectionSchema = z.object({
  title: z.string().min(1, "Section title is required"),
  entries: z.array(projectEntrySchema),
});

type ProjectsFormData = z.infer<typeof projectsSectionSchema>;

interface ProjectsFormProps {
  section: Section;
}

export function ProjectsForm({ section }: ProjectsFormProps) {
  const { updateSection, setIsEditingSection } = useResumeContext();
  
  const { control, handleSubmit, watch, setValue, formState: { errors } } = useForm<ProjectsFormData>({
    resolver: zodResolver(projectsSectionSchema),
    defaultValues: {
      title: section.title,
      entries: (section.data as ProjectEntry[]).map(entry => ({
        ...entry,
        description: entry.description || [''],
        technologies: entry.technologies || [],
      })),
    },
  });

  const { fields, append, remove, update } = useFieldArray({
    control,
    name: 'entries',
  });

  const onSubmit = (data: ProjectsFormData) => {
    const processedData = data.entries.map(entry => ({
      ...entry,
      description: entry.description.filter(d => d.trim() !== ''),
      technologies: entry.technologies?.filter(t => t.trim() !== ''),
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
    if (entry.description && entry.description.length > 1) {
      const newDescription = entry.description.filter((_, i) => i !== pointIndex);
      setValue(`entries.${entryIndex}.description`, newDescription);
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
        <Label htmlFor="sectionTitle-projects">Section Title</Label>
        <Controller name="title" control={control} render={({ field }) => <Input id="sectionTitle-projects" {...field} />} />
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
          
          <div>
            <Label htmlFor={`entries.${index}.name`}>Project Name</Label>
            <Controller name={`entries.${index}.name`} control={control} render={({ field }) => <Input {...field} />} />
            {errors.entries?.[index]?.name && <p className="text-destructive text-sm">{errors.entries[index]?.name?.message}</p>}
          </div>

          <div>
            <Label>Description Points</Label>
            {(watch(`entries.${index}.description`) || ['']).map((descPoint, pointIndex) => (
              <div key={`${field.id}-desc-${pointIndex}`} className="flex items-center gap-2 mb-1">
                <Textarea
                  value={descPoint}
                  onChange={(e) => updateDescriptionPoint(index, pointIndex, e.target.value)}
                  rows={1}
                  className="min-h-[2.5rem]"
                />
                <Button type="button" variant="ghost" size="icon" onClick={() => addDescriptionPoint(index, pointIndex)}><PlusCircle size={16}/></Button>
                {(watch(`entries.${index}.description`)?.length ?? 0) > 1 && (
                    <Button type="button" variant="ghost" size="icon" className="text-destructive" onClick={() => removeDescriptionPoint(index, pointIndex)}><Trash2 size={16}/></Button>
                )}
              </div>
            ))}
            {errors.entries?.[index]?.description && <p className="text-destructive text-sm">{errors.entries[index]?.description?.message || errors.entries?.[index]?.description?.[0]?.message}</p>}
          </div>
          
          <div>
            <Label htmlFor={`entries.${index}.technologies`}>Technologies (comma-separated)</Label>
            <Controller 
              name={`entries.${index}.technologies`} 
              control={control} 
              render={({ field }) => (
                <Input 
                  {...field} 
                  value={Array.isArray(field.value) ? field.value.join(', ') : ''}
                  onChange={(e) => field.onChange(e.target.value.split(',').map(t => t.trim()))}
                  placeholder="e.g., React, Node.js, Python"
                />
              )} 
            />
          </div>
          
          <div>
            <Label htmlFor={`entries.${index}.link`}>Project Link (Optional)</Label>
            <Controller name={`entries.${index}.link`} control={control} render={({ field }) => <Input {...field} placeholder="https://github.com/user/project" />} />
             {errors.entries?.[index]?.link && <p className="text-destructive text-sm">{errors.entries[index]?.link?.message}</p>}
          </div>
        </div>
      ))}
      
      <Button type="button" variant="outline" onClick={() => append({ id: Math.random().toString(), name: '', description: [''], technologies: [], link: '' })}>
        <PlusCircle className="mr-2 h-4 w-4" /> Add Project
      </Button>
      
      <div className="flex justify-end gap-2 mt-6">
        <Button type="button" variant="outline" onClick={() => setIsEditingSection(null)}>Cancel</Button>
        <Button type="submit">Save Projects</Button>
      </div>
    </form>
  );
}
