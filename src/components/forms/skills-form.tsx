
'use client';

import type { SkillEntry, Section } from '@/types/resume';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useResumeContext } from '@/contexts/resume-context';
import { PlusCircle, Trash2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const skillEntrySchema = z.object({
  id: z.string(),
  name: z.string().optional(),
  level: z.enum(['Beginner', 'Intermediate', 'Advanced', 'Expert']).optional(),
});

const skillsSectionSchema = z.object({
  title: z.string().optional(),
  entries: z.array(skillEntrySchema).optional(),
});

type SkillsFormData = z.infer<typeof skillsSectionSchema>;

interface SkillsFormProps {
  section: Section;
}

export function SkillsForm({ section }: SkillsFormProps) {
  const { updateSection, setIsEditingSection } = useResumeContext();
  
  const { control, handleSubmit, formState: { errors } } = useForm<SkillsFormData>({
    resolver: zodResolver(skillsSectionSchema),
    defaultValues: {
      title: section.title,
      entries: section.data as SkillEntry[],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'entries',
  });

  const onSubmit = (data: SkillsFormData) => {
    const processedEntries = data.entries?.filter(entry => entry.name && entry.name.trim() !== '') || [];
    updateSection(section.id, processedEntries, data.title);
    setIsEditingSection(null);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <Label htmlFor="sectionTitle-skills">Section Title</Label>
        <Controller name="title" control={control} render={({ field }) => <Input id="sectionTitle-skills" {...field} />} />
        {errors.title && <p className="text-destructive text-sm">{errors.title.message}</p>}
      </div>

      <div className="space-y-3">
        {fields.map((field, index) => (
          <div key={field.id} className="flex items-end gap-2 p-3 border rounded-md">
            <div className="flex-grow">
              <Label htmlFor={`entries.${index}.name`}>Skill Name</Label>
              <Controller name={`entries.${index}.name`} control={control} render={({ field }) => <Input {...field} />} />
              {errors.entries?.[index]?.name && <p className="text-destructive text-sm mt-1">{errors.entries[index]?.name?.message}</p>}
            </div>
            <div className="w-1/3">
              <Label htmlFor={`entries.${index}.level`}>Level</Label>
              <Controller
                name={`entries.${index}.level`}
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                      <SelectItem value="Expert">Expert</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <Button type="button" variant="ghost" size="icon" className="text-destructive" onClick={() => remove(index)}>
              <Trash2 size={18} />
            </Button>
          </div>
        ))}
      </div>
      
      <Button type="button" variant="outline" onClick={() => append({ id: Math.random().toString(), name: '' })}>
        <PlusCircle className="mr-2 h-4 w-4" /> Add Skill
      </Button>
      
      <div className="flex justify-end gap-2 mt-6">
        <Button type="button" variant="outline" onClick={() => setIsEditingSection(null)}>Cancel</Button>
        <Button type="submit">Save Skills</Button>
      </div>
    </form>
  );
}
