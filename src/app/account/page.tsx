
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
import { User, FileText, Landmark, LifeBuoy, LogOut, Phone, BadgeHelp, Mail, Banknote, Wallet, Calendar } from 'lucide-react';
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
    fullName: 'Full Name:',
    phoneNumber: 'Phone Number:',
    idNumber: 'ID Number:',
    email: 'Email:',
    bankWalletName: 'Bank/Wallet Name:',
    accountNumber: 'Account Number:',
    createdAt: 'Created At:',
    noData: 'Not provided',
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
    fullName: '氏名:',
    phoneNumber: '電話番号:',
    idNumber: 'ID番号:',
    email: 'Eメール:',
    bankWalletName: '銀行/ウォレット名:',
    accountNumber: '口座番号:',
    createdAt: '作成日:',
    noData: '未提供',
  },
};

export default function AccountPage() {
  const [language, setLanguage] = useState<'en' | 'jp'>('en');
  const [userPhone, setUserPhone] = useState('');
  const [userAccount, setUserAccount] = useState<any>(null);
  const router = useRouter();
  const { toast } = useToast();
  const t = translations[language];

  useEffect(() => {
    const loggedInUserStr = localStorage.getItem('loggedInUser');
    if (loggedInUserStr) {
      const loggedInUser = JSON.parse(loggedInUserStr);
      setUserPhone(loggedInUser.phone);

      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const currentUser = users.find((u: any) => u.phone === loggedInUser.phone);

      const savedApplicationStr = localStorage.getItem(`loanApplication_${loggedInUser.phone}`);
      if(savedApplicationStr) {
        setUserAccount({ ...currentUser, ...JSON.parse(savedApplicationStr) });
      } else if (currentUser) {
        setUserAccount(currentUser);
      }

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
            <p className="text-gray-500">{t.welcomeBack} {userAccount?.fullName || userPhone}</p>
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
              <AccordionContent className="p-4 pt-0 text-gray-700 space-y-3">
                {userAccount && (
                  <div className="border-t pt-4">
                    <div className="flex items-center gap-3">
                        <User size={20} className="text-blue-500"/>
                        <span>{t.fullName}</span>
                        <span className="font-medium">{userAccount.fullName || t.noData}</span>
                    </div>
                     <div className="flex items-center gap-3">
                        <Phone size={20} className="text-green-500"/>
                        <span>{t.phoneNumber}</span>
                        <span className="font-medium">{userPhone}</span>
                    </div>
                     <div className="flex items-center gap-3">
                        <BadgeHelp size={20} className="text-purple-500"/>
                        <span>{t.idNumber}</span>
                        <span className="font-medium">{userAccount.idNumber || t.noData}</span>
                    </div>
                     <div className="flex items-center gap-3">
                        <Mail size={20} className="text-yellow-500"/>
                        <span>{t.email}</span>
                        <span className="font-medium">{userAccount.email || t.noData}</span>
                    </div>
                    <div className="border-t my-3"></div>
                     <div className="flex items-center gap-3">
                        <Banknote size={20} className="text-blue-500"/>
                        <span>{t.bankWalletName}</span>
                        <span className="font-medium">{userAccount.bankName || t.noData}</span>
                    </div>
                     <div className="flex items-center gap-3">
                        <Wallet size={20} className="text-pink-500"/>
                        <span>{t.accountNumber}</span>
                        <span className="font-medium">{userAccount.accountNumber || t.noData}</span>
                    </div>
                     <div className="flex items-center gap-3">
                        <Calendar size={20} className="text-red-500"/>
                        <span>{t.createdAt}</span>
                        <span className="font-medium">{userAccount.createdAt ? new Date(userAccount.createdAt).toLocaleDateString() : t.noData}</span>
                    </div>
                  </div>
                )}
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
