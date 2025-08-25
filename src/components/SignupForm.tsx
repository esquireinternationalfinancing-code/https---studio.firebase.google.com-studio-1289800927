
'use client';

import { useEffect, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Phone, Lock, Eye, EyeOff, KeyRound } from 'lucide-react';
import Link from 'next/link';
import { Label } from './ui/label';
import { useToast } from '@/hooks/use-toast';

const translations = {
  en: {
    phoneLabel: 'Phone Number',
    passwordLabel: 'Password',
    confirmPasswordLabel: 'Confirm Password',
    verificationCodeLabel: 'Your Verification Code',
    verificationCodePlaceholder: 'Enter the code show above',
    signupButton: 'Sign Up',
    loginText: 'Already have an account? ',
    loginLink: 'Login',
    invalidCode: 'Invalid verification code. Please try again.',
    signupSuccess: 'Signup successful!',
  },
  jp: {
    phoneLabel: '電話番号',
    passwordLabel: 'パスワード',
    confirmPasswordLabel: 'パスワードを確認する',
    verificationCodeLabel: 'あなたの認証コード',
    verificationCodePlaceholder: '上記のコードを入力してください',
    signupButton: '登録する',
    loginText: 'すでにアカウントをお持ちですか？',
    loginLink: 'ログイン',
    invalidCode: '認証コードが無効です。もう一度お試しください。',
    signupSuccess: '登録に成功しました！',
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


function SubmitButton({ language }: { language: 'en' | 'jp' }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full text-lg bg-primary hover:bg-primary/90 text-primary-foreground">
      {pending ? '...' : translations[language].signupButton}
    </Button>
  );
}

export function SignupForm({ language }: { language: 'en' | 'jp' }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const { toast } = useToast();
  const t = translations[language];

  useEffect(() => {
    setVerificationCode(generateCode());
  }, []);

  const handleSignup = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const enteredCode = formData.get('verification-code') as string;

    if (enteredCode.toUpperCase() !== verificationCode) {
      toast({
        title: 'Error',
        description: t.invalidCode,
        variant: 'destructive',
      });
      // Regenerate code on failure
      setVerificationCode(generateCode());
      // Clear the input
      const codeInput = document.getElementById('verification-code') as HTMLInputElement;
      if (codeInput) {
        codeInput.value = '';
      }
      return;
    }

    // Handle successful signup
    toast({
      title: 'Success',
      description: t.signupSuccess,
    });
    console.log('Form submitted successfully!');
    // Here you would typically redirect the user or perform another action
  };

  return (
    <div className="w-full max-w-sm">
      <Card className="shadow-2xl shadow-primary/10 transition-all duration-300 hover:shadow-primary/20 bg-card/60 backdrop-blur-sm">
        <CardContent className="p-8">
          <form onSubmit={handleSignup} className="space-y-6">
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder={t.phoneLabel}
                required
                className="pl-10"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder={t.passwordLabel}
                required
                className="pl-10 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showPassword ? <EyeOff className="h-5 w-5 text-muted-foreground" /> : <Eye className="h-5 w-5 text-muted-foreground" />}
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                id="confirm-password"
                name="confirm-password"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder={t.confirmPasswordLabel}
                required
                className="pl-10 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showConfirmPassword ? <EyeOff className="h-5 w-5 text-muted-foreground" /> : <Eye className="h-5 w-5 text-muted-foreground" />}
              </button>
            </div>
            <div className="space-y-2">
              <Label htmlFor="verification-code" className="text-sm font-medium text-muted-foreground">
                {t.verificationCodeLabel}
              </Label>
              <Card className="mb-2 bg-card/60 backdrop-blur-sm">
                <CardContent className="p-2 pt-2">
                  <p className="text-center text-xl font-bold tracking-widest text-foreground">
                    {verificationCode}
                  </p>
                </CardContent>
              </Card>
               <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="verification-code"
                  name="verification-code"
                  type="text"
                  placeholder={t.verificationCodePlaceholder}
                  required
                  className="pl-10"
                  autoCapitalize="characters"
                />
              </div>
            </div>
            <SubmitButton language={language} />
          </form>
          <p className="mt-6 text-center text-sm">
            {t.loginText}
            <Link href="/" className="font-semibold text-primary hover:underline">
              {t.loginLink}
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
