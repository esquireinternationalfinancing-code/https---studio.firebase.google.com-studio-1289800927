
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Phone, CreditCard, Calendar } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const translations = {
  en: {
    getLoan: 'Get ¥500,000 - ¥40,000,000 Loans.',
    monthlyRate: 'Only 2% Monthly.',
    fastApproval: '• Fast approval.',
    flexibleTerms: '• Flexible terms.',
    highSecurity: '• High Security and Privacy.',
    contactUs: 'Contact us now',
    loanApplication: 'Loan Application',
    selectAmountAndPeriod: 'Select your desired loan amount and period',
    phoneNumber: 'Phone Number',
    enterPhoneNumber: 'Enter your phone number',
    loanAmount: 'Loan Amount (¥)',
    enterLoanAmount: 'Enter amount (¥500,000 - ¥40,000,000)',
    loanPeriod: 'Loan Period',
    months: 'months',
    next: 'Next',
  },
  jp: {
    getLoan: '¥500,000 - ¥40,000,000のローンを取得します。',
    monthlyRate: '月々わずか2％。',
    fastApproval: '• 迅速な承認。',
    flexibleTerms: '• 柔軟な条件。',
    highSecurity: '• 高いセキュリティとプライバシー。',
    contactUs: '今すぐお問い合わせください',
    loanApplication: 'ローン申し込み',
    selectAmountAndPeriod: 'ご希望のローン金額と期間を選択してください',
    phoneNumber: '電話番号',
    enterPhoneNumber: '電話番号を入力してください',
    loanAmount: 'ローン金額 (円)',
    enterLoanAmount: '金額を入力してください (¥500,000 - ¥40,000,000)',
    loanPeriod: 'ローン期間',
    months: 'ヶ月',
    next: '次へ',
  },
};

const LoanApplicationForm = ({ language }: { language: 'en' | 'jp' }) => {
  const [loanPeriod, setLoanPeriod] = useState('6');
  const t = translations[language];

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="relative mb-4">
        <Image
          src="https://placehold.co/600x300.png"
          alt="Family enjoying their new home"
          data-ai-hint="happy family home"
          width={600}
          height={300}
          className="rounded-lg object-cover"
        />
        <div className="absolute inset-0 bg-blue-900/80 rounded-lg p-6 flex flex-col justify-center items-start text-white">
          <h2 className="text-2xl font-bold">{t.getLoan}</h2>
          <p className="text-lg mb-4">{t.monthlyRate}</p>
          <ul className="text-sm space-y-1 mb-4">
            <li>{t.fastApproval}</li>
            <li>{t.flexibleTerms}</li>
            <li>{t.highSecurity}</li>
          </ul>
          <Button className="bg-yellow-400 text-blue-900 hover:bg-yellow-500">
            {t.contactUs}
          </Button>
        </div>
      </div>

      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-800">{t.loanApplication}</CardTitle>
          <p className="text-center text-gray-500">{t.selectAmountAndPeriod}</p>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="phone" className="flex items-center gap-2 font-semibold text-gray-700">
                <Phone className="text-blue-600" />
                {t.phoneNumber}
              </label>
              <Input id="phone" type="tel" placeholder={t.enterPhoneNumber} />
            </div>
            <div className="space-y-2">
              <label htmlFor="loan-amount" className="flex items-center gap-2 font-semibold text-gray-700">
                <CreditCard className="text-blue-600" />
                {t.loanAmount}
              </label>
              <Input id="loan-amount" type="text" placeholder={t.enterLoanAmount} />
            </div>
            <div className="space-y-2">
               <label className="flex items-center gap-2 font-semibold text-gray-700">
                <Calendar className="text-blue-600" />
                {t.loanPeriod}
              </label>
              <div className="grid grid-cols-2 gap-4">
                {['6', '12', '18', '24'].map((period) => (
                  <Button
                    key={period}
                    type="button"
                    variant={loanPeriod === period ? 'default' : 'outline'}
                    onClick={() => setLoanPeriod(period)}
                    className={loanPeriod === period ? 'bg-blue-600 text-white' : ''}
                  >
                    {period} {t.months}
                  </Button>
                ))}
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter>
          <Button className="w-full">{t.next}</Button>
        </CardFooter>
      </Card>
    </div>
  );
};


export default function DashboardPage() {
  const [language, setLanguage] = useState<'en' | 'jp'>('en');
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Header />
       <div className="absolute top-20 right-4 flex gap-2">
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
      <main className="flex-grow p-4 pt-16">
        <LoanApplicationForm language={language}/>
      </main>
      <Footer />
    </div>
  );
}
