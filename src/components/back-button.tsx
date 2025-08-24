'use client';

import { useRouter } from 'next/navigation';
import { ButtonHTMLAttributes } from 'react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';


type BackButtonProps = {
  title: string;
  className?: string
  variant?: 'default' | 'destructive' | 'outline' | 'ghost' | 'secondary' | 'link' | null | undefined;
} & ButtonHTMLAttributes<HTMLButtonElement>

const BackButton = ({ title, variant, className, ...props }: BackButtonProps) => {
  const router = useRouter();

  return (
    <Button variant={variant} title={title} onClick={() => router.back()} className={cn(`flex items-center space-x-2`, className)} {...props}>
      <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='currentColor' className='h-5 w-5 animate-goback'>
        <path fillRule='evenodd' d='M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z' clipRule='evenodd'></path>
      </svg>
      <span>{ title }</span>
    </Button>
  );
};

export { BackButton };
