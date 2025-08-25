'use client';

import { useEffect, useRef, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useToast } from '@/hooks/use-toast';
import { getSavingsTips, type SavingsState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { CherryBlossomIcon } from '@/components/icons/CherryBlossomIcon';
import { Skeleton } from './ui/skeleton';

const initialState: SavingsState = {};

const translations = {
  en: {
    title: 'AI Savings Assistant',
    description: 'Tell us your monthly income, expenses, and savings goal.',
    incomeLabel: 'Monthly Income (Yen)',
    incomePlaceholder: '300000',
    expensesLabel: 'Monthly Expenses (Yen)',
    expensesPlaceholder: '200000',
    goalLabel: 'Savings Goal',
    goalPlaceholder: 'e.g., Save 100,000 Yen for a trip to Okinawa',
    submitButton: 'Get Savings Tips!',
    submitButtonPending: 'Asking the AI...',
    resultsTitle: 'Your Personalized Savings Tips',
    errorTitle: 'Error',
  },
  jp: {
    title: 'AI節約アシスタント',
    description: '月々の収入、支出、そして貯金の目標を教えてください。',
    incomeLabel: '月収 (円)',
    incomePlaceholder: '300000',
    expensesLabel: '月間支出 (円)',
    expensesPlaceholder: '200000',
    goalLabel: '貯金目標',
    goalPlaceholder: '例：沖縄旅行のために10万円貯金したい',
    submitButton: '節約術をゲット！',
    submitButtonPending: 'AIに相談中...',
    resultsTitle: 'あなたのための節約術',
    errorTitle: 'エラー',
  },
};

function SubmitButton({ language }: { language: 'en' | 'jp' }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full text-lg">
      {pending ? translations[language].submitButtonPending : translations[language].submitButton}
    </Button>
  );
}

export function SavingsAssistant({ language }: { language: 'en' | 'jp' }) {
  const { toast } = useToast();
  const [state, formAction, isPending] = useActionState(getSavingsTips, initialState);
  const resultsRef = useRef<HTMLDivElement>(null);

  const t = translations[language];

  useEffect(() => {
    if (state.serverError) {
      toast({
        variant: 'destructive',
        title: t.errorTitle,
        description: state.serverError,
      });
    }
  }, [state.serverError, toast, t.errorTitle]);

  useEffect(() => {
    if (state.tips && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [state.tips]);

  return (
    <div className="w-full max-w-2xl space-y-8">
      <Card className="shadow-2xl shadow-primary/10 transition-all duration-300 hover:shadow-primary/20">
        <CardHeader>
          <CardTitle>{t.title}</CardTitle>
          <CardDescription>{t.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <input type="hidden" name="language" value={language} />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="income">{t.incomeLabel}</Label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">¥</span>
                  <Input id="income" name="income" type="number" placeholder={t.incomePlaceholder} required className="pl-8" />
                </div>
                {state.formErrors?.income && <p className="text-sm text-destructive">{state.formErrors.income[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="expenses">{t.expensesLabel}</Label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">¥</span>
                  <Input id="expenses" name="expenses" type="number" placeholder={t.expensesPlaceholder} required className="pl-8" />
                </div>
                {state.formErrors?.expenses && <p className="text-sm text-destructive">{state.formErrors.expenses[0]}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="savingsGoal">{t.goalLabel}</Label>
              <Textarea id="savingsGoal" name="savingsGoal" placeholder={t.goalPlaceholder} required />
              {state.formErrors?.savingsGoal && <p className="text-sm text-destructive">{state.formErrors.savingsGoal[0]}</p>}
            </div>
            <SubmitButton language={language} />
          </form>
        </CardContent>
      </Card>
      <div ref={resultsRef}>
        {isPending && (
          <div className="space-y-4">
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
          </div>
        )}
        {state.tips && (
          <div className="animate-in fade-in-50 duration-500">
            <h2 className="mb-4 text-center text-2xl font-bold text-foreground">{t.resultsTitle}</h2>
            <div className="space-y-4">
              {state.tips.map((tip, index) => (
                <Card key={index} className="overflow-hidden bg-card/80 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <CherryBlossomIcon className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                      <p className="text-card-foreground">{tip}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
