
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { SignupForm } from '@/components/SignupForm';
import { Button } from '@/components/ui/button';

const translations = {
  en: {
    title: 'Create an account',
    subtitle: 'Get started with Sakura Savings.',
  },
  jp: {
    title: 'アカウントを作成',
    subtitle: 'サクラ貯金を始めましょう。',
  },
};

export default function SignupPage() {
  const [language, setLanguage] = useState<'en' | 'jp'>('en');
  const t = translations[language];

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[-1] bg-gray-100" />
      <main className="container mx-auto flex min-h-screen flex-col items-center justify-center p-4">
        <div className="absolute top-4 right-4 flex gap-2">
          <Button
            variant={language === 'en' ? 'default' : 'outline'}
            onClick={() => setLanguage('en')}
          >
            EN
          </Button>
          <Button
            variant={language === 'jp' ? 'default' : 'outline'}
            onClick={() => setLanguage('jp')}
          >
            JP
          </Button>
        </div>

        <header className="mb-8 flex flex-col items-center text-center">
          <h1 className="text-5xl font-bold tracking-tight text-primary">
            {t.title}
          </h1>
           <p className="max-w-2xl text-lg text-muted-foreground">
            {t.subtitle}
          </p>
        </header>
        <div className="w-full max-w-sm">
          <SignupForm language={language} />
        </div>
      </main>
    </>
  );
}
