
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Phone, Lock, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const translations = {
  en: {
    phoneLabel: 'Phone Number',
    passwordLabel: 'Password',
    loginButton: 'Login',
    signupText: "Don't have an account yet? ",
    signupLink: 'Sign up',
    rememberMe: 'Remember me',
    loginSuccess: 'Login successful! Redirecting...',
    invalidCredentials: 'Invalid phone number or password.',
  },
  jp: {
    phoneLabel: '電話番号',
    passwordLabel: 'パスワード',
    loginButton: 'ログイン',
    signupText: 'アカウントをお持ちでないですか？ ',
    signupLink: '登録する',
    rememberMe: 'ログイン情報を記憶する',
    loginSuccess: 'ログインに成功しました！リダイレクトしています...',
    invalidCredentials: '電話番号またはパスワードが無効です。',
  },
};

function SubmitButton({ language }: { language: 'en' | 'jp' }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full text-lg bg-primary hover:bg-primary/90 text-primary-foreground">
      {pending ? '...' : translations[language].loginButton}
    </Button>
  );
}

export function LoginForm({ language }: { language: 'en' | 'jp' }) {
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const t = translations[language];

  useEffect(() => {
    const newlyRegisteredUser = localStorage.getItem('newlyRegisteredUser');
    if (newlyRegisteredUser) {
      const { phone, password } = JSON.parse(newlyRegisteredUser);
      const phoneInput = document.getElementById('phone') as HTMLInputElement;
      const passwordInput = document.getElementById('password') as HTMLInputElement;
      if (phoneInput && passwordInput) {
        phoneInput.value = phone;
        passwordInput.value = password;
      }
      localStorage.removeItem('newlyRegisteredUser');
    }
  }, []);

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const phone = formData.get('phone') as string;
    const password = formData.get('password') as string;

    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const user = existingUsers.find((user: any) => user.phone === phone && user.password === password);

    if (user) {
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      toast({
        title: 'Success',
        description: t.loginSuccess,
      });
      router.push('/dashboard');
    } else {
      toast({
        title: 'Error',
        description: t.invalidCredentials,
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="w-full max-w-sm">
      <Card className="shadow-2xl shadow-primary/10 transition-all duration-300 hover:shadow-primary/20 bg-card/60 backdrop-blur-sm">
        <CardContent className="p-8">
          <form onSubmit={handleLogin} className="space-y-6">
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
            <div className="flex items-center space-x-2">
              <Checkbox id="remember" />
              <Label htmlFor="remember" className="text-sm font-medium leading-none cursor-pointer">
                {t.rememberMe}
              </Label>
            </div>
            <SubmitButton language={language} />
          </form>
          <p className="mt-6 text-center text-sm">
            {t.signupText}
            <Link href="/signup" className="font-semibold text-primary hover:underline">
              {t.signupLink}
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
