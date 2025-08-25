import Image from 'next/image';
import { SavingsAssistant } from '@/components/SavingsAssistant';
import { OrigamiBirdIcon } from '@/components/icons/OrigamiBirdIcon';

export default function Home() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[-1]">
        <Image
          src="https://placehold.co/1920x1080.png"
          alt="Japanese cherry blossoms with a soft focus"
          data-ai-hint="cherry blossom soft focus"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <main className="container mx-auto flex min-h-screen flex-col items-center justify-center p-4 animate-in fade-in duration-1000">
        <header className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex items-center gap-4 text-primary">
            <OrigamiBirdIcon className="h-14 w-14" />
            <h1 className="font-headline text-6xl font-bold tracking-tight text-foreground">
              Sakura Savings
            </h1>
          </div>
          <p className="max-w-2xl text-lg text-muted-foreground">
            あなたの収入、支出、貯蓄目標に合わせた、文化的に適切な節約術をご提案します。
          </p>
        </header>

        <SavingsAssistant />
      </main>
    </>
  );
}
