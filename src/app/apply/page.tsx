
'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ArrowLeft, User, FileText, Banknote, Edit } from 'lucide-react';

const translations = {
    en: {
        step: 'Step 2 of 2 - Complete Your Information',
        back: 'Back',
        loanSummary: 'Loan Summary',
        loanAmount: 'Loan Amount',
        loanPeriod: 'Loan Period',
        estimatedMonthlyPayment: 'Estimated Monthly Payment',
        identity: 'Identity',
        basicInfo: 'Basic Information',
        bankInfo: 'Bank/Wallet Information',
        signature: 'Signature',
        submitLoan: 'Submit Loan',
        months: 'months',
    },
    jp: {
        step: 'ステップ2/2 - 情報を入力してください',
        back: '戻る',
        loanSummary: 'ローン概要',
        loanAmount: 'ローン金額',
        loanPeriod: 'ローン期間',
        estimatedMonthlyPayment: '推定月々のお支払い',
        identity: '身元',
        basicInfo: '基本情報',
        bankInfo: '銀行/ウォレット情報',
        signature: '署名',
        submitLoan: 'ローンを申し込む',
        months: 'ヶ月',
    },
};

function ApplyContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [language, setLanguage] = useState<'en' | 'jp'>('en');

    const loanAmount = searchParams.get('amount') || '0';
    const loanPeriod = searchParams.get('period') || '0';
    const monthlyPayment = searchParams.get('payment') || '0';
    const t = translations[language];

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
                        <h1 className="text-2xl font-bold text-blue-800">{t.step}</h1>
                    </div>
                    <Button variant="link" onClick={() => router.back()} className="text-blue-600 mb-4">
                        <ArrowLeft className="mr-2" /> {t.back}
                    </Button>
                    <Card className="mb-6">
                        <CardContent className="p-4">
                            <h2 className="text-lg font-bold text-blue-800 mb-2">{t.loanSummary}</h2>
                            <div className="space-y-1 text-gray-700">
                                <p>{t.loanAmount}: ¥{Number(loanAmount).toLocaleString()}</p>
                                <p>{t.loanPeriod}: {loanPeriod} {t.months}</p>
                                <p>{t.estimatedMonthlyPayment}: ¥{Number(monthlyPayment).toLocaleString()}</p>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="space-y-4">
                        <Button variant="outline" className="w-full justify-start p-6 text-lg">
                            <FileText className="mr-4 text-blue-600" /> {t.identity}
                        </Button>
                        <Button variant="outline" className="w-full justify-start p-6 text-lg">
                            <User className="mr-4 text-blue-600" /> {t.basicInfo}
                        </Button>
                        <Button variant="outline" className="w-full justify-start p-6 text-lg">
                            <Banknote className="mr-4 text-blue-600" /> {t.bankInfo}
                        </Button>
                        <Button variant="outline" className="w-full justify-start p-6 text-lg">
                            <Edit className="mr-4 text-blue-600" /> {t.signature}
                        </Button>
                    </div>

                    <Button className="w-full mt-8 bg-slate-600 hover:bg-slate-700 text-lg">
                        {t.submitLoan}
                    </Button>
                </div>
            </main>
            <Footer />
        </div>
    );
}


export default function ApplyPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ApplyContent />
        </Suspense>
    )
}
