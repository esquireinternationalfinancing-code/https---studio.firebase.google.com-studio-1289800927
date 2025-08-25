'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { PiggyBank, Landmark, HandCoins, LogOut, Settings, HelpCircle, User } from 'lucide-react';
import { FallingSakura } from '@/components/FallingSakura';
import Image from 'next/image';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ phone: string } | null>(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    } else {
      router.push('/');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    router.push('/');
  };

  if (!user) {
    return null; // or a loading spinner
  }

  return (
    <>
      <FallingSakura />
       <div className="pointer-events-none fixed inset-0 z-[-1]">
        <Image
          src="https://placehold.co/1920x1080.png"
          alt="Japanese landscape with a soft focus"
          data-ai-hint="japanese landscape soft focus"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>
      <div className="flex min-h-screen animate-in fade-in duration-1000">
        <aside className="w-64 bg-card/60 backdrop-blur-sm p-6 flex-col justify-between hidden md:flex">
          <div>
            <h2 className="text-2xl font-bold text-primary mb-8">Sakura Savings</h2>
            <nav className="space-y-4">
              <Button variant="ghost" className="w-full justify-start text-lg"><PiggyBank className="mr-2" /> Savings</Button>
              <Button variant="ghost" className="w-full justify-start text-lg"><Landmark className="mr-2" /> Accounts</Button>
              <Button variant="ghost" className="w-full justify-start text-lg"><HandCoins className="mr-2" /> Loans</Button>
            </nav>
          </div>
          <div>
            <Button variant="ghost" className="w-full justify-start text-lg"><Settings className="mr-2" /> Settings</Button>
            <Button variant="ghost" className="w-full justify-start text-lg"><HelpCircle className="mr-2" /> Help</Button>
            <Button variant="ghost" className="w-full justify-start text-lg" onClick={handleLogout}><LogOut className="mr-2" /> Logout</Button>
          </div>
        </aside>

        <main className="flex-1 p-6 sm:p-8">
          <header className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <div className="flex items-center gap-4">
              <span className="text-muted-foreground">{user.phone}</span>
              <Avatar>
                <AvatarFallback><User /></AvatarFallback>
              </Avatar>
            </div>
          </header>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="md:col-span-2 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Your Balance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-5xl font-bold text-primary">¥1,234,567</p>
                <p className="text-muted-foreground">+5.2% from last month</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col space-y-2">
                <Button>Transfer Money</Button>
                <Button variant="outline">Deposit</Button>
                <Button variant="outline">Savings Goal</Button>
              </CardContent>
            </Card>

            <Card className="lg:col-span-3 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Savings Goals</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Placeholder for savings goals */}
                <div className="text-center text-muted-foreground py-8">
                  You have no active savings goals.
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </>
  );
}
