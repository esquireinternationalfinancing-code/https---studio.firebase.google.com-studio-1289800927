
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Phone, Wallet, Calendar, Home, User, CreditCard } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const LoanApplicationForm = () => {
  const [loanPeriod, setLoanPeriod] = useState('6');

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
          <h2 className="text-2xl font-bold">Get ¥500,000 - ¥40,000,000 Loans.</h2>
          <p className="text-lg mb-4">Only 2% Monthly.</p>
          <ul className="text-sm space-y-1 mb-4">
            <li>• Fast approval.</li>
            <li>• Flexible terms.</li>
            <li>• High Security and Privacy.</li>
          </ul>
          <Button className="bg-yellow-400 text-blue-900 hover:bg-yellow-500">
            Contact us now
          </Button>
        </div>
      </div>

      <p className="text-center font-semibold text-gray-600 mb-4">
        Step 1 of 2 — Choose Your Loan
      </p>

      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-800">Loan Application</CardTitle>
          <p className="text-center text-gray-500">Select your desired loan amount and period</p>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="phone" className="flex items-center gap-2 font-semibold text-gray-700">
                <Phone className="text-blue-600" />
                Phone Number
              </label>
              <Input id="phone" type="tel" placeholder="Enter your phone number" />
            </div>
            <div className="space-y-2">
              <label htmlFor="loan-amount" className="flex items-center gap-2 font-semibold text-gray-700">
                <CreditCard className="text-blue-600" />
                Loan Amount (¥)
              </label>
              <Input id="loan-amount" type="text" placeholder="Enter amount (¥500,000 - ¥40,000,000)" />
            </div>
            <div className="space-y-2">
               <label className="flex items-center gap-2 font-semibold text-gray-700">
                <Calendar className="text-blue-600" />
                Loan Period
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
                    {period} months
                  </Button>
                ))}
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};


export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Header />
      <main className="flex-grow p-4">
        <LoanApplicationForm />
      </main>
      <Footer />
    </div>
  );
}
