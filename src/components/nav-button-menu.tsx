import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';


type Choices = {
  title: string,
  href: string,
};

type Props = {
  icon: LucideIcon,
  label: string,
  choices: Choices[],
};

export const NavButtonMenu = ({ icon: Icon, label, choices }: Props) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant='ghost' size='icon' className='rounded-full cursor-pointer'>
          <Icon className='h-[1.2rem] w-[1.2rem]' />
          <span className='sr-only'>{ label }</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        {choices.map((choice) => {
          return (
            <DropdownMenuItem key={choice.title} asChild>
              <Link href={choice.href}>{ choice.title }</Link>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

