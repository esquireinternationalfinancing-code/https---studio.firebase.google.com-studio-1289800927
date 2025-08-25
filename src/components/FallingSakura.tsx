'use client';

import { useEffect, useState } from 'react';
import { CherryBlossomIcon } from './icons/CherryBlossomIcon';

export function FallingSakura() {
  const [petals, setPetals] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const createPetal = (id: number) => {
      const style = {
        left: `${Math.random() * 100}vw`,
        animationDelay: `${Math.random() * 15}s`,
        fontSize: `${Math.random() * 1.5 + 0.5}rem`,
      };
      return <CherryBlossomIcon key={id} className="petal" style={style} />;
    };

    const petalCount = 30;
    const generatedPetals = Array.from({ length: petalCount }, (_, i) => createPetal(i));
    setPetals(generatedPetals);
  }, []);

  return <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-50 overflow-hidden">{petals}</div>;
}
