/**
 * @fileOverview Zod schemas for the savings tips flow.
 */
import {z} from 'zod';

export const SavingsTipsInputSchema = z.object({
  income: z.number().describe("The user's monthly income in Yen."),
  expenses: z.number().describe("The user's monthly expenses in Yen."),
  savingsGoal: z.string().describe("The user's savings goal description."),
  language: z.enum(['en', 'jp']).describe("The user's preferred language."),
});
export type SavingsTipsInput = z.infer<typeof SavingsTipsInputSchema>;

export const SavingsTipsOutputSchema = z.object({
  savingsTips: z
    .array(z.string().describe('A personalized savings tip relevant to Japanese culture.'))
    .describe('An array of savings tips.'),
});
export type SavingsTipsOutput = z.infer<typeof SavingsTipsOutputSchema>;
