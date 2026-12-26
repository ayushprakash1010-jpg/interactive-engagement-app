import { BarChart3, ClipboardList, Cloud, Star, Trophy, type LucideIcon } from 'lucide-react';

/**
 * Three sample prompts, each with its own draft. They follow the rules in
 * apps/api/src/ai/ai.service.ts: 2 to 5 activities, of these five types only.
 * The AI does not draft Q&A, so none of these mention it.
 */

const TYPES = {
  poll: { name: 'Poll', Icon: BarChart3 },
  quiz: { name: 'Quiz', Icon: Trophy },
  wordcloud: { name: 'Word cloud', Icon: Cloud },
  feedback: { name: 'Feedback', Icon: Star },
  survey: { name: 'Survey', Icon: ClipboardList },
} satisfies Record<string, { name: string; Icon: LucideIcon }>;

export interface Agenda {
  label: string;
  prompt: string;
  /** The dashboard shows a pacing tip with every draft, so the samples do too. */
  tip: string;
  items: { type: (typeof TYPES)[keyof typeof TYPES]; title: string; detail: string }[];
  /** Step 0 types the prompt, step 1 drafts, then one step per item. */
  marks: readonly number[];
}

export const TYPING_MS = 24;

function agenda(sample: Omit<Agenda, 'marks'>): Agenda {
  const typed = sample.prompt.length * TYPING_MS + 250;
  return {
    ...sample,
    marks: [0, typed, ...sample.items.map((_, index) => typed + 800 + index * 320)],
  };
}

export const AGENDAS: readonly Agenda[] = [
  agenda({
    label: 'All-hands',
    prompt: 'Kickoff for a 200-person all-hands after a tough quarter',
    tip: 'Read the word cloud out loud before you open the poll.',
    items: [
      { type: TYPES.wordcloud, title: 'One word for last quarter', detail: 'Up to 3 words each' },
      { type: TYPES.poll, title: 'What should we talk about first?', detail: '4 options' },
      { type: TYPES.survey, title: 'What would make this quarter easier?', detail: '3 questions' },
      { type: TYPES.feedback, title: 'Was this hour useful?', detail: 'Rating and comment' },
    ],
  }),
  agenda({
    label: 'Webinar',
    prompt: 'Product webinar for new customers, 30 minutes',
    tip: 'Ask the first poll while people are still joining.',
    items: [
      { type: TYPES.poll, title: 'What are you hoping to fix?', detail: '4 options' },
      {
        type: TYPES.quiz,
        title: 'Which feature would you use?',
        detail: '3 questions, 20 seconds each',
      },
      {
        type: TYPES.feedback,
        title: 'What should we show next time?',
        detail: 'Rating and comment',
      },
    ],
  }),
  agenda({
    label: 'Lecture',
    prompt: 'First statistics lecture for students who are nervous about maths',
    tip: 'Leave a few minutes between the two quizzes.',
    items: [
      { type: TYPES.poll, title: 'How do you feel about numbers?', detail: '4 options' },
      {
        type: TYPES.wordcloud,
        title: 'Where did you last see an average?',
        detail: 'Up to 3 words each',
      },
      { type: TYPES.quiz, title: 'Mean, median or mode?', detail: '5 questions, 20 seconds each' },
      {
        type: TYPES.quiz,
        title: 'What does this chart hide?',
        detail: '3 questions, 30 seconds each',
      },
      { type: TYPES.feedback, title: 'What is still unclear?', detail: 'One comment' },
    ],
  }),
];
