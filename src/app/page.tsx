'use client';

import { useState } from 'react';
import Image from 'next/image';
import { SavingsAssistant } from '@/components/SavingsAssistant';
import { OrigamiBirdIcon } from '@/components/icons/OrigamiBirdIcon';
import { Button } from '@/components/ui/button';
import { FallingSakura } from '@/components/FallingSakura';

const translations = {
  en: {
    title: 'Sakura Savings',
    subtitle: 'Get culturally-relevant savings tips tailored to your income, expenses, and savings goals.',
  },
  jp: {
    title: 'Sakura Savings',
    subtitle: 'あなたの収入、支出、貯蓄目標に合わせた、文化的に適切な節約術をご提案します。',
  },
};

export default function Home() {
  const [language, setLanguage] = useState<'en' | 'jp'>('jp');

  return (
    <>
      <FallingSakura />
      <div className="pointer-events-none fixed inset-0 z-[-1]">
        <Image
          src="https://placehold.co/1920x1080.png"
          alt="Japanese cherry blossoms with a soft focus"
          data-ai-hint="cherry blossom soft focus"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <main className="container mx-auto flex min-h-screen flex-col items-center justify-center p-4 animate-in fade-in duration-1000">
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
          <div className="mb-4 flex items-center gap-4 text-primary">
            <OrigamiBirdIcon className="h-14 w-14" />
            <h1 className="font-headline text-6xl font-bold tracking-tight text-foreground">
              {translations[language].title}
            </h1>
          </div>
          <p className="max-w-2xl text-lg text-muted-foreground">
            {translations[language].subtitle}
          </p>
        </header>

        <SavingsAssistant language={language} />
      </main>
    </>
  );
}
