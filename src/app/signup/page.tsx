'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { SignupForm } from '@/components/SignupForm';
import { FallingSakura } from '@/components/FallingSakura';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

const translations = {
  en: {
    title: 'Create an account',
    subtitle: 'Get started with Sakura Savings.',
    verificationCodeLabel: 'Your Verification Code',
  },
  jp: {
    title: 'アカウントを作成',
    subtitle: 'サクラ貯金を始めましょう。',
    verificationCodeLabel: 'あなたの認証コード',
  },
};

function generateCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export default function SignupPage() {
  const [language, setLanguage] = useState<'en' | 'jp'>('en');
  const [verificationCode, setVerificationCode] = useState('');
  const t = translations[language];

  useEffect(() => {
    setVerificationCode(generateCode());
  }, []);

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
          <h1 className="font-headline text-5xl font-bold tracking-tight text-foreground">
            {t.title}
          </h1>
           <p className="max-w-2xl text-lg text-muted-foreground">
            {t.subtitle}
          </p>
        </header>
        <div className="w-full max-w-sm">
          <Card className="mb-4 bg-card/60 backdrop-blur-sm">
            <CardHeader className="p-4 pb-0">
              <Label className="text-sm font-medium text-muted-foreground">{t.verificationCodeLabel}</Label>
            </CardHeader>
            <CardContent className="p-4 pt-2">
              <p className="text-center text-2xl font-bold tracking-widest text-foreground">
                {verificationCode}
              </p>
            </CardContent>
          </Card>
          <SignupForm language={language} />
        </div>
      </main>
    </>
  );
}
