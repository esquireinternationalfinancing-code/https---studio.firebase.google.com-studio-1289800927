import type { SVGProps } from "react";

export function CherryBlossomIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="1.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <path d="M2.77,11.23a4,4,0,0,1,4-4,4,4,0,0,1,4,4,5,5,0,0,0,5,5,4,4,0,0,1,4,4,4,4,0,0,1-4,4,5,5,0,0,0-5-5,4,4,0,0,1-4-4Z"/>
      <path d="M12,17a5,5,0,0,0,5,5"/>
      <circle cx="12" cy="12" r="2"/>
    </svg>
  );
}
