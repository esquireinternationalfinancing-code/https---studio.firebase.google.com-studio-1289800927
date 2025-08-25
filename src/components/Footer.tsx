
'use client';

import { Home, Wallet, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/wallet', icon: Wallet, label: 'Wallet' },
  { href: '/account', icon: User, label: 'Account' },
];

export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <nav className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <Link href={item.href} key={item.label}>
            <div
              className={cn(
                'flex flex-col items-center gap-1 text-gray-500',
                pathname === item.href && 'text-blue-600'
              )}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs">{item.label}</span>
            </div>
          </Link>
        ))}
      </nav>
    </footer>
  );
}
