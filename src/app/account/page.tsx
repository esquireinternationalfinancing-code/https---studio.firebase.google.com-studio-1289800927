
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { User, FileText, Landmark, LifeBuoy, LogOut } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const translations = {
  en: {
    myAccount: 'My Account',
    welcomeBack: 'Welcome back,',
    creditRating: 'Credit Rating: Pending For Approval',
    profileInformation: 'Profile Information',
    otherInformation: 'Other Information',
    loanSummary: 'Loan Summary',
    supportHelp: 'Support & Help',
    logout: 'Logout',
    logoutSuccess: 'You have been logged out.',
  },
  jp: {
    myAccount: 'マイアカウント',
    welcomeBack: 'おかえりなさい、',
    creditRating: '信用格付け：承認待ち',
    profileInformation: 'プロフィール情報',
    otherInformation: 'その他の情報',
    loanSummary: 'ローン概要',
    supportHelp: 'サポートとヘルプ',
    logout: 'ログアウト',
    logoutSuccess: 'ログアウトしました。',
  },
};

export default function AccountPage() {
  const [language, setLanguage] = useState<'en' | 'jp'>('en');
  const [userPhone, setUserPhone] = useState('');
  const router = useRouter();
  const { toast } = useToast();
  const t = translations[language];

  useEffect(() => {
    const loggedInUserStr = localStorage.getItem('loggedInUser');
    if (loggedInUserStr) {
      const loggedInUser = JSON.parse(loggedInUserStr);
      setUserPhone(loggedInUser.phone);
    } else {
        router.push('/');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    toast({
        title: 'Success',
        description: t.logoutSuccess,
    });
    router.push('/');
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Header />
      <div className="absolute top-20 right-4 flex gap-2 z-10">
        <Button
          variant={language === 'en' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setLanguage('en')}
        >
          EN
        </Button>
        <Button
          variant={language === 'jp' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setLanguage('jp')}
        >
          JP
        </Button>
      </div>
      <main className="flex-grow p-4 pt-16 pb-20">
        <div className="w-full max-w-md mx-auto">
          <div className="text-center mb-4">
            <h1 className="text-3xl font-bold text-primary">{t.myAccount}</h1>
            <p className="text-gray-500">{t.welcomeBack} {userPhone}</p>
          </div>

          <Card className="mb-6 text-center">
            <CardContent className="p-6">
              <p className="text-5xl font-bold text-primary">0</p>
              <p className="text-yellow-600 font-semibold">{t.creditRating}</p>
            </CardContent>
          </Card>
          
          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="bg-white rounded-lg shadow-sm border-none">
              <AccordionTrigger className="p-4 hover:no-underline">
                <div className="flex items-center gap-3">
                    <User className="text-blue-600" />
                    <span className="font-semibold">{t.profileInformation}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-4 pt-0">
                Yes. It adheres to the WAI-ARIA design pattern.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white rounded-lg shadow-sm border-none">
              <AccordionTrigger className="p-4 hover:no-underline">
                 <div className="flex items-center gap-3">
                    <FileText className="text-blue-600" />
                    <span className="font-semibold">{t.otherInformation}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-4 pt-0">
                Yes. It comes with default styles that matches the other
                components&apos; aesthetic.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-white rounded-lg shadow-sm border-none">
              <AccordionTrigger className="p-4 hover:no-underline">
                 <div className="flex items-center gap-3">
                    <Landmark className="text-blue-600" />
                    <span className="font-semibold">{t.loanSummary}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-4 pt-0">
                Yes. It's animated by default, but you can disable it if you
                prefer.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-white rounded-lg shadow-sm border-none">
              <AccordionTrigger className="p-4 hover:no-underline">
                 <div className="flex items-center gap-3">
                    <LifeBuoy className="text-blue-600" />
                    <span className="font-semibold">{t.supportHelp}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-4 pt-0">
                Yes. It's animated by default, but you can disable it if you
                prefer.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <Button 
            variant="destructive" 
            className="w-full mt-8 text-lg bg-red-600 hover:bg-red-700"
            onClick={handleLogout}
          >
            <LogOut className="mr-2" />
            {t.logout}
          </Button>

        </div>
      </main>
      <Footer />
    </div>
  );
}
