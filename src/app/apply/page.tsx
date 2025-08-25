
'use client';

import { Suspense, useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, User, FileText, Banknote, Edit, Upload, X, CheckCircle } from 'lucide-react';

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
        validation: {
            title: 'Incomplete Form',
            allFields: 'Please fill out all required fields, upload all documents, and provide a signature.',
            fullName: 'Full Name is required.',
            idNumber: 'ID Number is required.',
            idFront: 'ID (Front) photo is required.',
            idBack: 'ID (Back) photo is required.',
            selfieId: 'Selfie + ID photo is required.',
            company: 'Company/Business is required.',
            position: 'Position is required.',
            phoneNumber: 'Phone Number is required.',
            monthlyIncome: 'Monthly Income is required.',
            monthlyExpense: 'Monthly Expense is required.',
            address: 'Address is required.',
            emailAddress: 'Email Address is required.',
            emailInvalid: 'Please enter a valid email address.',
            otherContactName: 'Other Contact Name is required.',
            otherContactPhone: 'Other Contact Phone Number is required.',
            relationship: 'Relationship to You is required.',
            bankWalletName: 'Bank/Wallet Name is required.',
            accountNumber: 'Account Number is required.',
            signature: 'Signature is required.',
            noSymbols: "field cannot contain symbols.",
        },
        submission: {
            successTitle: "Success!",
            successDescription: "Your loan application has been submitted successfully.",
            updateDescription: "Your loan application has been submited successfully.",
            close: "Close",
        },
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
         validation: {
            title: 'フォームが不完全です',
            allFields: 'すべての必須フィールドに入力し、すべてのドキュメントをアップロードし、署名を提供してください。',
            fullName: '氏名は必須です。',
            idNumber: 'ID番号は必須です。',
            idFront: 'ID（表）の写真は必須です。',
            idBack: 'ID（裏）の写真は必須です。',
            selfieId: 'セルフィー+ IDの写真は必須です。',
            company: '会社/事業は必須です。',
            position: '役職は必須です。',
            phoneNumber: '電話番号は必須です。',
            monthlyIncome: '月収は必須です。',
            monthlyExpense: '月間経費は必須です。',
            address: '住所は必須です。',
            emailAddress: 'メールアドレスは必須です。',
            emailInvalid: '有効なメールアドレスを入力してください。',
            otherContactName: 'その他の連絡先の名前は必須です。',
            otherContactPhone: 'その他の連絡先の電話番号は必須です。',
            relationship: 'あなたとの関係は必須です。',
            bankWalletName: '銀行/ウォレット名は必須です。',
            accountNumber: '口座番号は必須です。',
            signature: '署名は必須です。',
            noSymbols: "フィールドに記号を含めることはできません。",
        },
        submission: {
            successTitle: "成功！",
            successDescription: "ローン申請書が正常に提出されました。",
            updateDescription: "ローン申請書が正常に更新されました。",
            close: "閉じる",
        },
    },
};

const ImageUploader = ({ label, id, language, onImageUpload, imagePreview }: { label: string; id: string; language: 'en' | 'jp'; onImageUpload: (id: string, src: string | null) => void; imagePreview: string | null; }) => {
    const t = translations[language];
    const inputRef = useRef<HTMLInputElement>(null);

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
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


function SignatureCanvas({ language, onSignatureChange, signatureData }: { language: 'en' | 'jp'; onSignatureChange: (data: string | null) => void; signatureData: string | null }) {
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
        if (!ctx || !canvasRef.current) return;
        ctx.closePath();
        setIsDrawing(false);
        onSignatureChange(canvasRef.current.toDataURL());
    };
    
    const clearSignature = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        onSignatureChange(null);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        if(signatureData){
            const image = new window.Image();
            image.src = signatureData;
            image.onload = () => {
                ctx.drawImage(image, 0, 0);
            }
        }
    }, [signatureData]);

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

function ApplyContent({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
    const router = useRouter();
    const [language, setLanguage] = useState<'en' | 'jp'>('en');
    const { toast } = useToast();
    const [isUpdating, setIsUpdating] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    
    // State for all form fields
    const [fullName, setFullName] = useState('');
    const [idNumber, setIdNumber] = useState('');
    const [company, setCompany] = useState('');
    const [position, setPosition] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [monthlyIncome, setMonthlyIncome] = useState('');
    const [monthlyExpense, setMonthlyExpense] = useState('');
    const [address, setAddress] = useState('');
    const [email, setEmail] = useState('');
    const [otherContactName, setOtherContactName] = useState('');
    const [otherContactPhone, setOtherContactPhone] = useState('');
    const [relationship, setRelationship] = useState('');
    const [bankName, setBankName] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [signatureData, setSignatureData] = useState<string | null>(null);

    const [identityData, setIdentityData] = useState<{idFront: string | null, idBack: string | null, selfieId: string | null}>({
        idFront: null,
        idBack: null,
        selfieId: null,
    });
    
    const [isIdentityOpen, setIsIdentityOpen] = useState(false);
    const [isBasicInfoOpen, setIsBasicInfoOpen] = useState(false);
    const [isBankInfoOpen, setIsBankInfoOpen] = useState(false);
    const [isSignatureOpen, setIsSignatureOpen] = useState(false);
    
    const [isIdentityComplete, setIsIdentityComplete] = useState(false);
    const [isBasicInfoComplete, setIsBasicInfoComplete] = useState(false);
    const [isBankInfoComplete, setIsBankInfoComplete] = useState(false);
    const [isSignatureComplete, setIsSignatureComplete] = useState(false);

    useEffect(() => {
        const loggedInUserStr = localStorage.getItem('loggedInUser');
        if (loggedInUserStr) {
            const loggedInUser = JSON.parse(loggedInUserStr);
            const savedApplicationStr = localStorage.getItem(`loanApplication_${loggedInUser.phone}`);
            if (savedApplicationStr) {
                const savedApplication = JSON.parse(savedApplicationStr);
                setFullName(savedApplication.fullName || '');
                setIdNumber(savedApplication.idNumber || '');
                setCompany(savedApplication.company || '');
                setPosition(savedApplication.position || '');
                setPhoneNumber(savedApplication.phoneNumber || '');
                setMonthlyIncome(savedApplication.monthlyIncome || '');
                setMonthlyExpense(savedApplication.monthlyExpense || '');
                setAddress(savedApplication.address || '');
                setEmail(savedApplication.email || '');
                setOtherContactName(savedApplication.otherContactName || '');
                setOtherContactPhone(savedApplication.otherContactPhone || '');
                setRelationship(savedApplication.relationship || '');
                setBankName(savedApplication.bankName || '');
                setAccountNumber(savedApplication.accountNumber || '');
                setIsUpdating(true);
            }
        }
    }, []);

    useEffect(() => {
        const isComplete = !!(fullName && idNumber && identityData.idFront && identityData.idBack && identityData.selfieId);
        setIsIdentityComplete(isComplete);
    }, [fullName, idNumber, identityData]);

    useEffect(() => {
        const isComplete = !!(company && position && phoneNumber && monthlyIncome && monthlyExpense && address && email && otherContactName && otherContactPhone && relationship);
        setIsBasicInfoComplete(isComplete);
    }, [company, position, phoneNumber, monthlyIncome, monthlyExpense, address, email, otherContactName, otherContactPhone, relationship]);

    useEffect(() => {
        const isComplete = !!(bankName && accountNumber);
        setIsBankInfoComplete(isComplete);
    }, [bankName, accountNumber]);

    useEffect(() => {
        const isComplete = !!(signatureData && !signatureData.endsWith("AAAAAAAAAAAAAAAAAAAA"));
        setIsSignatureComplete(isComplete);
    }, [signatureData]);

    const handleImageUpload = (id: string, src: string | null) => {
        setIdentityData(prev => ({ ...prev, [id]: src }));
    };

    const loanAmount = (searchParams.amount as string) || '0';
    const loanPeriod = (searchParams.period as string) || '0';
    const monthlyPayment = (searchParams.payment as string) || '0';
    const t = translations[language];

    const handleSanitizedInputChange = (setter: React.Dispatch<React.SetStateAction<string>>, allowSpaces = true) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const regex = allowSpaces ? /^[a-zA-Z0-9\s]*$/ : /^[a-zA-Z0-9]*$/;
        if (regex.test(e.target.value)) {
            setter(e.target.value);
        }
    };
    
    const handleNumericInputChange = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const regex = /^[0-9]*$/;
        if (regex.test(e.target.value)) {
            setter(e.target.value);
        }
    };

     const handlePhoneInputChange = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const regex = /^[\d\s()+-]*$/;
        if (regex.test(e.target.value)) {
            setter(e.target.value);
        }
    };

    const validateForm = () => {
        const { validation } = t;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const checks = [
            { check: !fullName, msg: validation.fullName },
            { check: !idNumber, msg: validation.idNumber },
            { check: !identityData.idFront, msg: validation.idFront },
            { check: !identityData.idBack, msg: validation.idBack },
            { check: !identityData.selfieId, msg: validation.selfieId },
            { check: !company, msg: validation.company },
            { check: !position, msg: validation.position },
            { check: !phoneNumber, msg: validation.phoneNumber },
            { check: !monthlyIncome, msg: validation.monthlyIncome },
            { check: !monthlyExpense, msg: validation.monthlyExpense },
            { check: !address, msg: validation.address },
            { check: !email, msg: validation.emailAddress },
            { check: email && !emailRegex.test(email), msg: validation.emailInvalid },
            { check: !otherContactName, msg: validation.otherContactName },
            { check: !otherContactPhone, msg: validation.otherContactPhone },
            { check: !relationship, msg: validation.relationship },
            { check: !bankName, msg: validation.bankWalletName },
            { check: !accountNumber, msg: validation.accountNumber },
            { check: !signatureData || signatureData.endsWith("AAAAAAAAAAAAAAAAAAAA"), msg: validation.signature },
        ];

        for (const { check, msg } of checks) {
            if (check) {
                toast({
                    title: validation.title,
                    description: msg,
                    variant: 'destructive',
                });
                return false;
            }
        }
        return true;
    };
    
    const handleSubmit = () => {
        if (validateForm()) {
            const loggedInUserStr = localStorage.getItem('loggedInUser');
            if (!loggedInUserStr) {
                router.push('/');
                return;
            }
            const loggedInUser = JSON.parse(loggedInUserStr);

            const applicationData = {
                loanAmount,
                loanPeriod,
                monthlyPayment,
                fullName,
                idNumber,
                company,
                position,
                phoneNumber,
                monthlyIncome,
                monthlyExpense,
                address,
                email,
                otherContactName,
                otherContactPhone,
                relationship,
                bankName,
                accountNumber,
                // Do not store image data in local storage
                // signatureData,
                // identityData,
            };

            localStorage.setItem(`loanApplication_${loggedInUser.phone}`, JSON.stringify(applicationData));
            
            setShowSuccessModal(true);
        }
    };

    const handleCloseSuccessModal = () => {
        setShowSuccessModal(false);
        router.push('/wallet');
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
                                    <div className="flex items-center gap-2">
                                        {isIdentityComplete && <CheckCircle className="text-green-500" />}
                                        {isIdentityOpen && <X size={20}/>}
                                    </div>
                                </Button>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                                <Card className="mt-2">
                                    <CardContent className="p-4 space-y-4">
                                         <div>
                                            <Label htmlFor="fullname">{t.fullName}</Label>
                                            <Input id="fullname" value={fullName} onChange={handleSanitizedInputChange(setFullName)} className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="idnumber">{t.idNumber}</Label>
                                            <Input id="idnumber" value={idNumber} onChange={handleSanitizedInputChange(setIdNumber, false)} className="mt-1" />
                                        </div>
                                        <div className="flex justify-around mt-4">
                                            <ImageUploader id="idFront" label={t.idFront} language={language} onImageUpload={handleImageUpload} imagePreview={identityData.idFront} />
                                            <ImageUploader id="idBack" label={t.idBack} language={language} onImageUpload={handleImageUpload} imagePreview={identityData.idBack} />
                                        </div>
                                        <div className="flex justify-center mt-4">
                                            <ImageUploader id="selfieId" label={t.selfieId} language={language} onImageUpload={handleImageUpload} imagePreview={identityData.selfieId} />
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
                                    <div className="flex items-center gap-2">
                                        {isBasicInfoComplete && <CheckCircle className="text-green-500" />}
                                        {isBasicInfoOpen && <X size={20}/>}
                                    </div>
                                </Button>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                                <Card className="mt-2">
                                    <CardContent className="p-4 space-y-4">
                                        <div>
                                            <Label htmlFor="company">{t.company}</Label>
                                            <Input id="company" value={company} onChange={handleSanitizedInputChange(setCompany)} className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="position">{t.position}</Label>
                                            <Input id="position" value={position} onChange={handleSanitizedInputChange(setPosition)} className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="phonenumber">{t.phoneNumber}</Label>
                                            <Input id="phonenumber" type="tel" value={phoneNumber} onChange={handlePhoneInputChange(setPhoneNumber)} className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="monthlyincome">{t.monthlyIncome}</Label>
                                            <Input id="monthlyincome" type="text" value={monthlyIncome} onChange={handleNumericInputChange(setMonthlyIncome)} className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="monthlyexpense">{t.monthlyExpense}</Label>
                                            <Input id="monthlyexpense" type="text" value={monthlyExpense} onChange={handleNumericInputChange(setMonthlyExpense)} className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="address">{t.address}</Label>
                                            <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="email">{t.emailAddress}</Label>
                                            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1" />
                                        </div>
                                        <div className="pt-4">
                                            <h3 className="font-semibold text-blue-700">{t.otherContact}</h3>
                                            <div className="mt-2 space-y-4">
                                                <div>
                                                    <Label htmlFor="othercontactname">{t.name}</Label>
                                                    <Input id="othercontactname" value={otherContactName} onChange={handleSanitizedInputChange(setOtherContactName)} className="mt-1" />
                                                </div>
                                                <div>
                                                    <Label htmlFor="othercontactphone">{t.phoneNumber}</Label>
                                                    <Input id="othercontactphone" type="tel" value={otherContactPhone} onChange={handlePhoneInputChange(setOtherContactPhone)} className="mt-1" />
                                                </div>
                                                <div>
                                                    <Label htmlFor="relationship">{t.relationshipToYou}</Label>
                                                    <Select value={relationship} onValueChange={setRelationship}>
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
                                    <div className="flex items-center gap-2">
                                        {isBankInfoComplete && <CheckCircle className="text-green-500" />}
                                        {isBankInfoOpen && <X size={20}/>}
                                    </div>
                                </Button>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                                <Card className="mt-2">
                                    <CardContent className="p-4 space-y-4">
                                        <div>
                                            <Label htmlFor="bankname">{t.bankWalletName}</Label>
                                            <Input id="bankname" value={bankName} onChange={handleSanitizedInputChange(setBankName)} className="mt-1" />
                                        </div>
                                        <div>
                                            <Label htmlFor="accountnumber">{t.accountNumber}</Label>
                                            <Input id="accountnumber" type="text" value={accountNumber} onChange={handleNumericInputChange(setAccountNumber)} className="mt-1" />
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
                                    <div className="flex items-center gap-2">
                                      {isSignatureComplete && <CheckCircle className="text-green-500" />}
                                      {isSignatureOpen && <X size={20}/>}
                                    </div>
                                </Button>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                                <Card className="mt-2">
                                    <CardContent className="p-4 space-y-4">
                                        <SignatureCanvas language={language} onSignatureChange={setSignatureData} signatureData={signatureData} />
                                        <Button className="w-full" onClick={() => setIsSignatureOpen(false)}>{t.save}</Button>
                                    </CardContent>
                                </Card>
                            </CollapsibleContent>
                        </Collapsible>
                    </div>

                    <Button className="w-full mt-8 bg-slate-600 hover:bg-slate-700 text-lg" onClick={handleSubmit}>
                        {t.submitLoan}
                    </Button>
                </div>
            </main>
            <Footer />
            <AlertDialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle className="text-center text-green-600 text-2xl">{t.submission.successTitle}</AlertDialogTitle>
                    <AlertDialogDescription className="text-center text-lg">
                        {isUpdating ? t.submission.updateDescription : t.submission.successDescription}
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <div className="w-full">
                            <AlertDialogAction onClick={handleCloseSuccessModal} className="w-full bg-green-600 hover:bg-green-700">
                                {t.submission.close}
                            </AlertDialogAction>
                        </div>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}


export default function ApplyPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ApplyContent searchParams={searchParams} />
        </Suspense>
    )
}
