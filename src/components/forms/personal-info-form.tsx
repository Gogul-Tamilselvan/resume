'use client';

import type { PersonalInfo } from '@/types/resume';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useResumeContext } from '@/contexts/resume-context';
import Image from 'next/image';
import { UploadCloud, X } from 'lucide-react';
import React from 'react';

const personalInfoSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  title: z.string().min(1, 'Title is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  location: z.string().optional(),
  linkedin: z.string().optional(),
  github: z.string().optional(),
  website: z.string().optional(),
  avatar: z.string().optional(),
});

type PersonalInfoFormData = z.infer<typeof personalInfoSchema>;

export function PersonalInfoForm() {
  const { resumeData, updatePersonalInfo, setIsEditingSection } = useResumeContext();
  const { control, handleSubmit, setValue, watch, formState: { errors } } = useForm<PersonalInfoFormData>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: resumeData.personalInfo,
  });

  const currentAvatar = watch('avatar');

  const onSubmit = (data: PersonalInfoFormData) => {
    updatePersonalInfo(data);
    setIsEditingSection(null); // Close dialog
  };

  const handleAvatarUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setValue('avatar', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const removeAvatar = () => {
    setValue('avatar', `https://placehold.co/150x150.png`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Controller name="name" control={control} render={({ field }) => <Input id="name" {...field} />} />
          {errors.name && <p className="text-destructive text-sm">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="title">Professional Title</Label>
          <Controller name="title" control={control} render={({ field }) => <Input id="title" {...field} />} />
          {errors.title && <p className="text-destructive text-sm">{errors.title.message}</p>}
        </div>
      </div>
      
      <div>
        <Label htmlFor="avatar">Avatar URL / Upload</Label>
        <div className="flex items-center gap-4">
          {currentAvatar && !currentAvatar.startsWith('data:image') && (
            <Image data-ai-hint="professional portrait" src={currentAvatar} alt="Avatar Preview" width={64} height={64} className="rounded-full object-cover" />
          )}
          {currentAvatar && currentAvatar.startsWith('data:image') && (
            <Image data-ai-hint="professional portrait" src={currentAvatar} alt="Avatar Preview" width={64} height={64} className="rounded-full object-cover" />
          )}
          <Controller name="avatar" control={control} render={({ field }) => <Input id="avatar" {...field} placeholder="https://placehold.co/150x150.png" className="flex-1"/>} />
          <Button type="button" variant="outline" size="sm" onClick={removeAvatar} aria-label="Remove avatar"><X size={16}/></Button>
        </div>
        <Label htmlFor="avatar-upload" className="mt-2 text-sm text-primary cursor-pointer hover:underline flex items-center gap-1">
          <UploadCloud size={16} /> Upload Image
        </Label>
        <Input id="avatar-upload" type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
        {errors.avatar && <p className="text-destructive text-sm">{errors.avatar.message}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="email">Email</Label>
          <Controller name="email" control={control} render={({ field }) => <Input id="email" type="email" {...field} />} />
          {errors.email && <p className="text-destructive text-sm">{errors.email.message}</p>}
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Controller name="phone" control={control} render={({ field }) => <Input id="phone" {...field} />} />
          {errors.phone && <p className="text-destructive text-sm">{errors.phone.message}</p>}
        </div>
      </div>
      
      <div>
        <Label htmlFor="location">Location</Label>
        <Controller name="location" control={control} render={({ field }) => <Input id="location" {...field} />} />
        {errors.location && <p className="text-destructive text-sm">{errors.location.message}</p>}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <Label htmlFor="linkedin">LinkedIn Profile URL (linkedin.com/in/...)</Label>
          <Controller name="linkedin" control={control} render={({ field }) => <Input id="linkedin" {...field} placeholder="linkedin.com/in/yourprofile" />} />
          {errors.linkedin && <p className="text-destructive text-sm">{errors.linkedin.message}</p>}
        </div>
        <div>
          <Label htmlFor="github">GitHub Profile URL (github.com/...)</Label>
          <Controller name="github" control={control} render={({ field }) => <Input id="github" {...field} placeholder="github.com/yourusername"/>} />
          {errors.github && <p className="text-destructive text-sm">{errors.github.message}</p>}
        </div>
        <div>
          <Label htmlFor="website">Personal Website URL</Label>
          <Controller name="website" control={control} render={({ field }) => <Input id="website" {...field} placeholder="yourdomain.com" />} />
          {errors.website && <p className="text-destructive text-sm">{errors.website.message}</p>}
        </div>
      </div>
      
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={() => setIsEditingSection(null)}>Cancel</Button>
        <Button type="submit">Save Personal Info</Button>
      </div>
    </form>
  );
}
