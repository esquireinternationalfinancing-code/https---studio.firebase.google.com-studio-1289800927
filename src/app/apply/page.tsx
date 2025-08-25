
'use client';

import { Suspense, useState, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { ArrowLeft, User, FileText, Banknote, Edit, Upload, X } from 'lucide-react';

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
        identityModalTitle: 'Identity',
        fullName: 'Full Name',
        idNumber: 'ID Number',
        idFront: 'ID (Front)',
        idBack: 'ID (Back)',
        selfieId: 'Selfie + ID',
        upload: 'Upload Photo',
        save: 'Save',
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
        identityModalTitle: '身元',
        fullName: '氏名',
        idNumber: 'ID番号',
        idFront: 'ID（表）',
        idBack: 'ID（裏）',
        selfieId: 'セルフィー+ ID',
        upload: '写真をアップロード',
        save: '保存',
    },
};

const ImageUploader = ({ label, id, language, onImageUpload }: { label: string; id: string; language: 'en' | 'jp'; onImageUpload: (id: string, src: string | null) => void }) => {
    const t = translations[language];
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
                setImagePreview(result);
                onImageUpload(id, result);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const triggerFileUpload = () => {
        inputRef.current?.click();
    };

    return (
        <div className="flex flex-col items-center gap-2">
            <span className="text-sm font-medium">{label}</span>
            <div 
              className="w-40 h-24 bg-gray-200 rounded-lg flex items-center justify-center cursor-pointer relative overflow-hidden"
              onClick={triggerFileUpload}
            >
                {imagePreview ? (
                    <Image src={imagePreview} alt={label} layout="fill" objectFit="cover" />
                ) : (
                    <div className="flex flex-col items-center text-gray-500">
                      <Upload size={24}/>
                      <span className="text-xs mt-1">{t.upload}</span>
                    </div>
                )}
            </div>
             <input
                ref={inputRef}
                type="file"
                id={id}
                name={id}
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
            />
        </div>
    );
};


function ApplyContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [language, setLanguage] = useState<'en' | 'jp'>('en');
    const [identityData, setIdentityData] = useState({
        idFront: null,
        idBack: null,
        selfieId: null,
    });

    const handleImageUpload = (id: string, src: string | null) => {
        setIdentityData(prev => ({ ...prev, [id]: src }));
    };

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
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="outline" className="w-full justify-start p-6 text-lg">
                                    <FileText className="mr-4 text-blue-600" /> {t.identity}
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px]">
                                <DialogHeader>
                                    <DialogTitle className="flex items-center gap-2">
                                        <FileText className="text-blue-600" />
                                        {t.identityModalTitle}
                                    </DialogTitle>
                                </DialogHeader>
                                <div className="grid gap-4 py-4">
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="fullname" className="text-right col-span-4 text-left">
                                            {t.fullName}
                                        </Label>
                                        <Input id="fullname" className="col-span-4" />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="idnumber" className="text-right col-span-4 text-left">
                                            {t.idNumber}
                                        </Label>
                                        <Input id="idnumber" className="col-span-4" />
                                    </div>
                                    <div className="flex justify-around mt-4">
                                        <ImageUploader id="idFront" label={t.idFront} language={language} onImageUpload={handleImageUpload} />
                                        <ImageUploader id="idBack" label={t.idBack} language={language} onImageUpload={handleImageUpload} />
                                    </div>
                                    <div className="flex justify-center mt-4">
                                       <div className="flex flex-col items-center gap-2">
                                            <span className="text-sm font-medium">{t.selfieId}</span>
                                            <div 
                                              className="w-48 h-32 bg-gray-200 rounded-lg flex items-center justify-center cursor-pointer relative overflow-hidden"
                                              onClick={() => document.getElementById('selfieId-input')?.click()}
                                            >
                                                {identityData.selfieId ? (
                                                    <Image src={identityData.selfieId} alt={t.selfieId} layout="fill" objectFit="cover" />
                                                ) : (
                                                    <div className="flex flex-col items-center text-gray-500">
                                                      <Upload size={32}/>
                                                      <span className="text-xs mt-1">{t.upload}</span>
                                                    </div>
                                                )}
                                            </div>
                                             <input
                                                type="file"
                                                id="selfieId-input"
                                                name="selfieId"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) {
                                                        const reader = new FileReader();
                                                        reader.onloadend = () => {
                                                            handleImageUpload('selfieId', reader.result as string)
                                                        };
                                                        reader.readAsDataURL(file);
                                                    }
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                                 <DialogClose asChild>
                                    <Button type="button">{t.save}</Button>
                                </DialogClose>
                            </DialogContent>
                        </Dialog>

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

    