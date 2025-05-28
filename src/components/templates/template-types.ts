import type { ResumeData } from "@/types/resume";
import type { ComponentType } from "react";

export interface TemplateProps {
  data: ResumeData;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  component: ComponentType<TemplateProps>;
}
