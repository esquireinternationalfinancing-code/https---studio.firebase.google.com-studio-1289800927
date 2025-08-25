
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Wallet, Download, X, Clock, Info } from 'lucide-react';

const translations = {
  en: {
    withdrawWallet: 'Withdraw Wallet',
    loanCard: 'LOAN CARD',
    noName: 'No Name',
    currentBalance: 'CURRENT BALANCE',
    silverCard: 'Silver Card',
    withdrawalAmount: 'Withdrawal Amount',
    enterAmountToWithdraw: 'Enter amount to withdraw',
    enterOTP: 'Enter OTP code',
    withdraw: 'Withdraw',
    cancel: 'Cancel',
    loanStatus: 'Loan Status: Pending',
    loanPendingNotification: 'Notify: Your loan is pending for approval from Finance Department. Please be patient for approval.',
    securityInfo: 'The security of your fund is guaranteed by The Security System.',
  },
  jp: {
    withdrawWallet: 'ウォレットの引き出し',
    loanCard: 'ローンカード',
    noName: '名前なし',
    currentBalance: '現在の残高',
    silverCard: 'シルバーカード',
    withdrawalAmount: '引き出し額',
    enterAmountToWithdraw: '引き出し額を入力してください',
    enterOTP: 'OTPコードを入力してください',
    withdraw: '引き出す',
    cancel: 'キャンセル',
    loanStatus: 'ローン状況：保留中',
    loanPendingNotification: '通知：あなたのローンは財務部門からの承認待ちです。承認までしばらくお待ちください。',
    securityInfo: 'あなたの資金のセキュリティは、セキュリティシステムによって保証されています。',
  },
};

export default function WalletPage() {
  const [language, setLanguage] = useState<'en' | 'jp'>('en');
  const [bankName, setBankName] = useState('No Name');
  const [accountNumber, setAccountNumber] = useState('');
  const [balance, setBalance] = useState('0');
  const router = useRouter();
  const t = translations[language];

  useEffect(() => {
    const loggedInUserStr = localStorage.getItem('loggedInUser');
    if (loggedInUserStr) {
      const loggedInUser = JSON.parse(loggedInUserStr);
      const savedApplicationStr = localStorage.getItem(`loanApplication_${loggedInUser.phone}`);
      if (savedApplicationStr) {
        const savedApplication = JSON.parse(savedApplicationStr);
        setBankName(savedApplication.bankName || 'No Name');
        setAccountNumber(savedApplication.accountNumber || '');
        setBalance(savedApplication.loanAmount || '0');
      }
    }
  }, []);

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
          <h1 className="text-2xl font-bold text-center mb-4 text-primary flex items-center justify-center gap-2">
            <Wallet /> {t.withdrawWallet}
          </h1>
          <Card className="bg-blue-800 text-white p-6 rounded-xl shadow-lg mb-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm uppercase">{t.loanCard}</p>
                <p className="text-2xl font-bold">{bankName}</p>
                {accountNumber && <p className="text-lg">{accountNumber}</p>}
              </div>
              <div className="bg-gray-400 text-gray-800 text-xs font-bold px-2 py-1 rounded">
                {t.silverCard}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm uppercase">{t.currentBalance}</p>
              <p className="text-3xl font-bold">¥{Number(balance).toLocaleString()}</p>
            </div>
          </Card>

          <Card className="p-6 rounded-xl shadow-lg">
            <div className="flex justify-around mb-4">
              <div className="text-center flex flex-col items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500"><rect x="2" y="7" width="20" height="10" rx="2" ry="2"></rect><circle cx="12" cy="12" r="2"></circle><path d="M12 17v2 m-4-5-2-2m8 0 2-2"></path><path d="M12 17v-2"></path><path d="M12 15l3 3m-6 0 3-3"></path></svg>
                <p className="text-sm text-gray-500">{t.withdrawalAmount}</p>
                <p className="text-xl font-bold text-primary">¥{Number(balance).toLocaleString()}</p>
              </div>
              <div className="text-center flex flex-col items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><rect x="2" y="7" width="20" height="10" rx="2" ry="2"></rect><circle cx="12" cy="12" r="2"></circle><path d="M2 12h2m16 0h2"></path></svg>
                <p className="text-sm text-gray-500">{t.currentBalance}</p>
                <p className="text-xl font-bold text-primary">¥{Number(balance).toLocaleString()}</p>
              </div>
            </div>
            <form className="space-y-4">
              <Input type="number" placeholder={t.enterAmountToWithdraw} className="text-center" />
              <Input type="text" placeholder={t.enterOTP} className="text-center" />
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-lg">
                <Download className="mr-2" /> {t.withdraw}
              </Button>
              <Button variant="outline" className="w-full text-lg">
                <X className="mr-2" /> {t.cancel}
              </Button>
            </form>
          </Card>

           <Card className="mt-6 p-4 rounded-xl shadow-lg bg-yellow-100 border border-yellow-200">
            <div className="flex flex-col items-center text-center text-yellow-800">
              <Clock className="mb-2" size={32} />
              <p className="font-bold text-lg">{t.loanStatus}</p>
              <p className="text-sm mt-2">{t.loanPendingNotification}</p>
              <div className="flex items-center mt-4 text-xs text-gray-600">
                <Info size={16} className="mr-2" />
                <span>{t.securityInfo}</span>
              </div>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
