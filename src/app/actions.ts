
'use server';

import { z } from 'zod';
import { japaneseSavingsTips } from '@/ai/flows/savings-tips';
import { SavingsTipsOutputSchema, type SavingsTipsInput } from '@/ai/schemas/savings-tips';

const SavingsTipsFormSchema = z.object({
  income: z.coerce.number().min(1, 'Please enter your income.'),
  expenses: z.coerce.number().min(0, 'Please enter your expenses.'),
  savingsGoal: z.string().min(3, 'Please describe your savings goal.'),
});

export type SavingsState = {
  formErrors?: {
    income?: string[];
    expenses?: string[];
    savingsGoal?: string[];
  };
  serverError?: string;
  tips?: string[];
};

export async function getSavingsTips(
  prevState: SavingsState,
  formData: FormData
): Promise<SavingsState> {
  const rawData = {
    income: formData.get('income'),
    expenses: formData.get('expenses'),
    savingsGoal: formData.get('savingsGoal'),
  };

  const validationResult = SavingsTipsFormSchema.safeParse(rawData);

  if (!validationResult.success) {
    return {
      formErrors: validationResult.error.flatten().fieldErrors,
    };
  }

  try {
    const output = await japaneseSavingsTips(validationResult.data as SavingsTipsInput);
    const validatedOutput = SavingsTipsOutputSchema.safeParse(output);
    if (validatedOutput.success) {
      return { tips: validatedOutput.data.savingsTips };
    }
    return { serverError: 'AI returned an invalid response.' };
  } catch (error) {
    console.error(error);
    return { serverError: 'Failed to get savings tips from the AI. Please try again.' };
  }
}
