
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { LoginForm } from '@/components/LoginForm';
import { FallingSakura } from '@/components/FallingSakura';
import { Button } from '@/components/ui/button';

const translations = {
  en: {
    title: 'Welcome',
    subtitle: 'Login to your account.',
  },
  jp: {
    title: 'ようこそ',
    subtitle: 'アカウントにログインしてください。',
  },
};

export default function Home() {
  const [language, setLanguage] = useState<'en' | 'jp'>('en');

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
           <h1 className="text-6xl font-bold tracking-tight text-primary">
              {translations[language].title}
            </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            {translations[language].subtitle}
          </p>
        </header>

        <LoginForm language={language} />
      </main>
    </>
  );
}
