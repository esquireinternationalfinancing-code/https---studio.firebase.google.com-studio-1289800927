'use client';

import { useEffect, useRef } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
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

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full text-lg">
      {pending ? 'AIに相談中...' : '節約術をゲット！'}
    </Button>
  );
}

export function SavingsAssistant() {
  const { toast } = useToast();
  const [state, formAction] = useFormState(getSavingsTips, initialState);
  const { pending } = useFormStatus();
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.serverError) {
      toast({
        variant: 'destructive',
        title: 'エラー',
        description: state.serverError,
      });
    }
  }, [state.serverError, toast]);

  useEffect(() => {
    if (state.tips && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [state.tips]);

  return (
    <div className="w-full max-w-2xl space-y-8">
      <Card className="shadow-2xl shadow-primary/10 transition-all duration-300 hover:shadow-primary/20">
        <CardHeader>
          <CardTitle>AI節約アシスタント</CardTitle>
          <CardDescription>月々の収入、支出、そして貯金の目標を教えてください。</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="income">月収 (円)</Label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">¥</span>
                  <Input id="income" name="income" type="number" placeholder="300000" required className="pl-8" />
                </div>
                {state.formErrors?.income && <p className="text-sm text-destructive">{state.formErrors.income[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="expenses">月間支出 (円)</Label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">¥</span>
                  <Input id="expenses" name="expenses" type="number" placeholder="200000" required className="pl-8" />
                </div>
                {state.formErrors?.expenses && <p className="text-sm text-destructive">{state.formErrors.expenses[0]}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="savingsGoal">貯金目標</Label>
              <Textarea id="savingsGoal" name="savingsGoal" placeholder="例：沖縄旅行のために10万円貯金したい" required />
              {state.formErrors?.savingsGoal && <p className="text-sm text-destructive">{state.formErrors.savingsGoal[0]}</p>}
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      <div ref={resultsRef}>
        {pending && (
          <div className="space-y-4">
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
          </div>
        )}
        {state.tips && (
          <div className="animate-in fade-in-50 duration-500">
            <h2 className="mb-4 text-center text-2xl font-bold text-foreground">あなたのための節約術</h2>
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
