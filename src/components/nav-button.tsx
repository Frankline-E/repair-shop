import Link from 'next/link';
import { LucideIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';


type Props = {
  icon: LucideIcon;
  label: string;
  href?: string;
  className?: string;
};

export const NavButton = ({ icon: Icon, label, href, className }: Props) => {
  return (
    <Button
      asChild
      size='icon'
      variant='ghost'
      title={ label }
      aria-label={ label }
      className={cn(`rounded-full`, className)}
    >
      { href ? (<Link href={href}><Icon /></Link>) : <Icon /> }
    </Button>
  );
};

