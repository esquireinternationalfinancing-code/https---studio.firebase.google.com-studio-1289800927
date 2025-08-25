
'use client';

import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Phone, CreditCard, Calendar, Wallet, CheckCircle, ArrowRight } from 'lucide-react';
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
    estimatedMonthlyPayment: 'Estimated Monthly Payment',
    applyForLoan: 'Apply for Loan',
    loanSummary: 'Loan summary',
    enterLoanDetails: 'Enter your loan details to view the summary',
    congratulations: 'Congratulations!',
    justWithdrew: 'just withdrew',
    successfully: 'Successfully!',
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
    estimatedMonthlyPayment: '推定月々のお支払い',
    applyForLoan: 'ローンを申し込む',
    loanSummary: 'ローン概要',
    enterLoanDetails: 'ローン詳細を入力して概要を表示します',
    congratulations: 'おめでとうございます！',
    justWithdrew: 'が引き出しました',
    successfully: '成功しました！',
  },
};

const recentWithdrawals = [
  { phone: '0118***295', amount: '¥880,000', date: '8/25/2025' },
  { phone: '0113***778', amount: '¥990,000', date: '8/25/2025' },
  { phone: '0755***987', amount: '¥11,970,000', date: '8/25/2025' },
  { phone: '0757***229', amount: '¥990,000', date: '8/25/2025' },
  { phone: '0901***456', amount: '¥2,500,000', date: '8/26/2025' },
  { phone: '0805***789', amount: '¥5,000,000', date: '8/26/2025' },
];


const LoanApplicationForm = ({ language }: { language: 'en' | 'jp' }) => {
  const [loanPeriod, setLoanPeriod] = useState('6');
  const [loanAmount, setLoanAmount] = useState('');
  const [visibleWithdrawals, setVisibleWithdrawals] = useState<any[]>([]);
  const router = useRouter();
  const t = translations[language];

  useEffect(() => {
    let timeouts: NodeJS.Timeout[] = [];
  
    const runAnimation = () => {
      timeouts.forEach(clearTimeout);
      timeouts = [];
      setVisibleWithdrawals([]);
  
      recentWithdrawals.forEach((item, index) => {
        const timeout = setTimeout(() => {
          setVisibleWithdrawals(prev => [...prev, item]);
        }, (index + 1) * 1500);
        timeouts.push(timeout);
      });
    };
  
    runAnimation();
    const interval = setInterval(runAnimation, (recentWithdrawals.length + 1) * 1500 + 1000); 
  
    return () => {
      timeouts.forEach(clearTimeout);
      clearInterval(interval);
    };
  }, [language]);


  const monthlyPayment = useMemo(() => {
    const amount = parseFloat(loanAmount);
    const period = parseInt(loanPeriod);
    const monthlyRate = 0.02; // 2%

    if (isNaN(amount) || isNaN(period) || amount <= 0 || period <= 0) {
      return null;
    }

    const monthly = (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -period));
    return monthly.toFixed(0);
  }, [loanAmount, loanPeriod]);

  const handleApply = () => {
    if (loanAmount && loanPeriod && monthlyPayment) {
      router.push(`/apply?amount=${loanAmount}&period=${loanPeriod}&payment=${monthlyPayment}`);
    }
  };
  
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
              <Input 
                id="loan-amount" 
                type="number" 
                placeholder={t.enterLoanAmount} 
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
              />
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
             <div className="bg-gray-100 rounded-lg p-4 text-center">
              <p className="flex items-center justify-center gap-2 font-semibold text-gray-700">
                <Wallet className="text-blue-600" />
                {t.estimatedMonthlyPayment}
              </p>
              <p className="text-2xl font-bold text-blue-800 mt-2">
                {monthlyPayment ? `¥${Number(monthlyPayment).toLocaleString()}` : '—'}
              </p>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-4">
          <Button className="w-full bg-slate-600 hover:bg-slate-700 text-lg" onClick={handleApply}>
            {t.applyForLoan}
            <ArrowRight className="ml-2"/>
          </Button>
        </CardFooter>
      </Card>
      
      <Card className="w-full mt-6">
        <CardHeader>
           <CardTitle className="text-center text-xl font-bold text-blue-800 flex items-center justify-center gap-2">
            <Wallet /> {t.loanSummary}
          </CardTitle>
          <p className="text-center text-gray-500">{t.enterLoanDetails}</p>
        </CardHeader>
        <CardContent className="space-y-3 min-h-[250px] overflow-hidden">
          {recentWithdrawals.map((item, index) => (
            <div key={`${item.phone}-${index}`} 
                 className={`bg-gray-100 rounded-lg p-3 transition-all duration-500 ease-in-out ${visibleWithdrawals.includes(item) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-green-500 mt-1" />
                <div>
                  <p className="text-sm text-gray-800">
                    {t.congratulations} {item.phone} {t.justWithdrew}
                  </p>
                  <p className="font-semibold text-blue-800">{item.amount} {t.successfully} {item.date}</p>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};


export default function DashboardPage() {
  const [language, setLanguage] = useState<'en' | 'jp'>('en');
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
        <LoanApplicationForm language={language}/>
      </main>
      <Footer />
    </div>
  );
}
