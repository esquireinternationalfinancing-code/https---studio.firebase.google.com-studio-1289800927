// savings-tips.ts
'use server';

/**
 * @fileOverview Provides personalized savings tips tailored for a Japanese audience.
 *
 * - japaneseSavingsTips - A function that generates culturally relevant savings tips.
 * - SavingsTipsInput - The input type for the japaneseSavingsTips function.
 * - SavingsTipsOutput - The return type for the japaneseSavingsTips function.
 */

import {ai} from '@/ai/genkit';
import {
  SavingsTipsInputSchema,
  SavingsTipsOutputSchema,
  type SavingsTipsInput,
  type SavingsTipsOutput,
} from '@/ai/schemas/savings-tips';

export async function japaneseSavingsTips(input: SavingsTipsInput): Promise<SavingsTipsOutput> {
  return japaneseSavingsTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'japaneseSavingsTipsPrompt',
  input: {schema: SavingsTipsInputSchema},
  output: {schema: SavingsTipsOutputSchema},
  prompt: `You are a financial advisor specializing in providing savings tips to a Japanese audience.

  Based on the user's income, expenses, and savings goal, provide 3 personalized savings tips that are relevant to Japanese culture and financial practices.
  The tips should be in the user's preferred language: {{language}}.

  Income: ¥{{{income}}}
  Expenses: ¥{{{expenses}}}
  Savings Goal: {{{savingsGoal}}}
  Language: {{{language}}}

  Consider incorporating elements such as:
  *   The concept of "Kakeibo" (Japanese budgeting method).
  *   Tips on utilizing "NISA" (Nippon Individual Savings Account).
  *   Culturally relevant saving habits.
  *   Frugality and mindful spending.
`,
});

const japaneseSavingsTipsFlow = ai.defineFlow(
  {
    name: 'japaneseSavingsTipsFlow',
    inputSchema: SavingsTipsInputSchema,
    outputSchema: SavingsTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
