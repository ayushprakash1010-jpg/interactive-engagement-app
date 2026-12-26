import {
  type CreateActivityPayload,
} from '@/hooks/use-activities';
import type { EventSettings } from '@iep/types';
import { ALL_TEMPLATES } from './templates-data';

export interface EventTemplate {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  estimatedDuration: string;
  recommendedAudience: string;
  difficulty?: 'Quick' | 'Standard' | 'Workshop';
  tags?: string[];
  featured?: boolean;
  settings: Partial<EventSettings>;
  categories: string[];
  activities: CreateActivityPayload[];
  objectives?: string[];
  expectedOutcomes?: string[];
  suggestedFlow?: { time: string, description: string }[];
}

/** Generated filler, such as "Meetings Template 1", with questions like "Question 1?". */
const FILLER_NAME = / Template \d+$/;

/**
 * The templates hosts can pick. Filler stays in templates-data but is not shown:
 * give one a real name and real activities and it appears by itself.
 */
export const EVENT_TEMPLATES: EventTemplate[] = ALL_TEMPLATES.filter(
  (template) => !FILLER_NAME.test(template.name),
);
