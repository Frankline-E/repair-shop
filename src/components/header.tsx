import React from 'react';
import Link from 'next/link';
import { HomeIcon, File, UsersRound, LogOut } from 'lucide-react';
import { LogoutLink } from '@kinde-oss/kinde-auth-nextjs/components';

import { Button } from '@/components/ui/button';
import { NavButton } from '@/components/nav-button';
import { ModeToggle } from '@/components/toggle-theme-mode';
import { NavButtonMenu } from '@/components/nav-button-menu';

import { CUSTOMER_NAV_BTN_CHOICES } from '@/constants';


export const Header = () => {
  return (
    <header className='animate-slide bg-background h-16 w-full flex items-center p-2 border-b sticky top-0 z-50 shadow-sm'>
      <div className='mx-auto w-full max-w-7xl flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <NavButton href='/home' label='Home' icon={ HomeIcon } className='text-xl' />
          <Link href='/home' className='flex items-center justify-center gap-2 ml-0' title='Home'>
            <h1 className='hidden sm:block font-bold m-0'>Computer Repair Shop</h1>
          </Link>
        </div>
        <div className='flex items-center gap-2 sm:gap-x-4'>
          <NavButton href='/tickets' label='Tickets' icon={ File } className='text-2xl' />
          <NavButtonMenu icon={UsersRound} label='Customers Menu' choices={ CUSTOMER_NAV_BTN_CHOICES } />
          <ModeToggle />
          <Button variant='ghost' size='icon' asChild aria-label='LogOut' title='LogOut' className=''>
            <LogoutLink>
              <LogOut className='h-5 w-5 rounded-full' />
            </LogoutLink>
          </Button>
        </div>
      </div>
    </header>
  );
};
