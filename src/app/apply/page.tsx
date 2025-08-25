
'use client';

import { Suspense, useState, useRef, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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
        company: 'Company/Business',
        position: 'Position',
        phoneNumber: 'Phone Number',
        monthlyIncome: 'Monthly Income',
        monthlyExpense: 'Monthly Expense',
        address: 'Address',
        emailAddress: 'Email Address',
        otherContact: 'Other Contact',
        name: 'Name',
        relationshipToYou: 'Relationship to You',
        selectRelationship: '-- Select relationship --',
        partner: 'Partner',
        parent: 'Parent',
        friend: 'Friend',
        relative: 'Relative',
        sibling: 'Sibling',
        bankWalletName: 'Bank/Wallet Name',
        accountNumber: 'Account Number',
        clearSignature: 'Clear Signature',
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
        company: '会社/事業',
        position: '役職',
        phoneNumber: '電話番号',
        monthlyIncome: '月収',
        monthlyExpense: '月間経費',
        address: '住所',
        emailAddress: 'メールアドレス',
        otherContact: 'その他の連絡先',
        name: '名前',
        relationshipToYou: 'あなたとの関係',
        selectRelationship: '-- 関係を選択してください --',
        partner: 'パートナー',
        parent: '親',
        friend: '友達',
        relative: '親戚',
        sibling: '兄弟姉妹',
        bankWalletName: '銀行/ウォレット名',
        accountNumber: '口座番号',
        clearSignature: '署名をクリア',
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


function SignatureCanvas({ language }: { language: 'en' | 'jp' }) {
    const t = translations[language];
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);

    const getPosition = (e: MouseEvent | TouchEvent) => {
        if (!canvasRef.current) return;
        const rect = canvasRef.current.getBoundingClientRect();
        if (e instanceof MouseEvent) {
            return { x: e.clientX - rect.left, y: e.clientY - rect.top };
        } else {
            return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
        }
    };

    const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        setIsDrawing(true);
        const pos = getPosition(e.nativeEvent);
        const ctx = canvasRef.current?.getContext('2d');
        if (!ctx || !pos) return;
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
    };

    const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        if (!isDrawing) return;
        const pos = getPosition(e.nativeEvent);
        const ctx = canvasRef.current?.getContext('2d');
        if (!ctx || !pos) return;
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    };

    const stopDrawing = () => {
        const ctx = canvasRef.current?.getContext('2d');
        if (!ctx) return;
        ctx.closePath();
        setIsDrawing(false);
    };
    
    const clearSignature = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
    }, []);

    return (
        <div className="flex flex-col gap-2">
            <canvas
                ref={canvasRef}
                className="w-full h-48 bg-gray-100 rounded-md border border-gray-300"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
            />
            <Button variant="link" onClick={clearSignature} className="self-start">
                {t.clearSignature}
            </Button>
        </div>
    );
}

function ApplyContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [language, setLanguage] = useState<'en' | 'jp'>('en');
    const [identityData, setIdentityData] = useState({
        idFront: null,
        idBack: null,
        selfieId: null,
    });
    const [isIdentityOpen, setIsIdentityOpen] = useState(false);
    const [isBasicInfoOpen, setIsBasicInfoOpen] = useState(false);
    const [isBankInfoOpen, setIsBankInfoOpen] = useState(false);
    const [isSignatureOpen, setIsSignatureOpen] = useState(false);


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
                        <Collapsible open={isIdentityOpen} onOpenChange={setIsIdentityOpen}>
                            <CollapsibleTrigger asChild>
                                 <Button variant="outline" className="w-full justify-between p-6 text-lg">
                                    <div className="flex items-center">
                                      <FileText className="mr-4 text-blue-600" /> {t.identity}
                                    </div>
                                     {isIdentityOpen && <X size={20}/>}
                                </Button>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                                <Card className="mt-2">
                                    <CardContent className="p-4 space-y-4">
                                         <div>
                                            <Label htmlFor="fullname">{t.fullName}</Label>
                                            <Input id="fullname" className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="idnumber">{t.idNumber}</Label>
                                            <Input id="idnumber" className="mt-1" />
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
                                        <Button className="w-full" onClick={() => setIsIdentityOpen(false)}>{t.save}</Button>
                                    </CardContent>
                                </Card>
                            </CollapsibleContent>
                        </Collapsible>

                        <Collapsible open={isBasicInfoOpen} onOpenChange={setIsBasicInfoOpen}>
                            <CollapsibleTrigger asChild>
                                 <Button variant="outline" className="w-full justify-between p-6 text-lg">
                                    <div className="flex items-center">
                                      <User className="mr-4 text-blue-600" /> {t.basicInfo}
                                    </div>
                                     {isBasicInfoOpen && <X size={20}/>}
                                </Button>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                                <Card className="mt-2">
                                    <CardContent className="p-4 space-y-4">
                                        <div>
                                            <Label htmlFor="company">{t.company}</Label>
                                            <Input id="company" className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="position">{t.position}</Label>
                                            <Input id="position" className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="phonenumber">{t.phoneNumber}</Label>
                                            <Input id="phonenumber" type="tel" className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="monthlyincome">{t.monthlyIncome}</Label>
                                            <Input id="monthlyincome" type="number" className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="monthlyexpense">{t.monthlyExpense}</Label>
                                            <Input id="monthlyexpense" type="number" className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="address">{t.address}</Label>
                                            <Input id="address" className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="email">{t.emailAddress}</Label>
                                            <Input id="email" type="email" className="mt-1" />
                                        </div>
                                        <div className="pt-4">
                                            <h3 className="font-semibold text-blue-700">{t.otherContact}</h3>
                                            <div className="mt-2 space-y-4">
                                                <div>
                                                    <Label htmlFor="othercontactname">{t.name}</Label>
                                                    <Input id="othercontactname" className="mt-1" />
                                                </div>
                                                <div>
                                                    <Label htmlFor="othercontactphone">{t.phoneNumber}</Label>
                                                    <Input id="othercontactphone" type="tel" className="mt-1" />
                                                </div>
                                                <div>
                                                    <Label htmlFor="relationship">{t.relationshipToYou}</Label>
                                                    <Select>
                                                        <SelectTrigger id="relationship" className="mt-1">
                                                            <SelectValue placeholder={t.selectRelationship} />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="partner">{t.partner}</SelectItem>
                                                            <SelectItem value="parent">{t.parent}</SelectItem>
                                                            <SelectItem value="friend">{t.friend}</SelectItem>
                                                            <SelectItem value="relative">{t.relative}</SelectItem>
                                                            <SelectItem value="sibling">{t.sibling}</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                            </div>
                                        </div>
                                        <Button className="w-full" onClick={() => setIsBasicInfoOpen(false)}>{t.save}</Button>
                                    </CardContent>
                                </Card>
                            </CollapsibleContent>
                        </Collapsible>
                        
                         <Collapsible open={isBankInfoOpen} onOpenChange={setIsBankInfoOpen}>
                            <CollapsibleTrigger asChild>
                                <Button variant="outline" className="w-full justify-between p-6 text-lg">
                                    <div className="flex items-center">
                                      <Banknote className="mr-4 text-blue-600" /> {t.bankInfo}
                                    </div>
                                    {isBankInfoOpen && <X size={20}/>}
                                </Button>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                                <Card className="mt-2">
                                    <CardContent className="p-4 space-y-4">
                                        <div>
                                            <Label htmlFor="bankname">{t.bankWalletName}</Label>
                                            <Input id="bankname" className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="accountnumber">{t.accountNumber}</Label>
                                            <Input id="accountnumber" type="number" className="mt-1" />
                                        </div>
                                        <Button className="w-full" onClick={() => setIsBankInfoOpen(false)}>{t.save}</Button>
                                    </CardContent>
                                </Card>
                            </CollapsibleContent>
                        </Collapsible>

                        <Collapsible open={isSignatureOpen} onOpenChange={setIsSignatureOpen}>
                            <CollapsibleTrigger asChild>
                                 <Button variant="outline" className="w-full justify-between p-6 text-lg">
                                    <div className="flex items-center">
                                      <Edit className="mr-4 text-blue-600" /> {t.signature}
                                    </div>
                                     {isSignatureOpen && <X size={20}/>}
                                </Button>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                                <Card className="mt-2">
                                    <CardContent className="p-4 space-y-4">
                                        <SignatureCanvas language={language} />
                                        <Button className="w-full" onClick={() => setIsSignatureOpen(false)}>{t.save}</Button>
                                    </CardContent>
                                </Card>
                            </CollapsibleContent>
                        </Collapsible>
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
