import React from 'react';
import Link from 'next/link';
import { HomeIcon, File, UsersRound, LogOut } from 'lucide-react';
import { LogoutLink } from '@kinde-oss/kinde-auth-nextjs/components';

import { NavButton } from './nav-button';
import { ModeToggle } from './toggle-theme-mode';
import { Button } from '@/components/ui/button';


export const Header = () => {
  return (
    <header className='animate-slide bg-background h-16 w-full flex items-center p-2 border-b sticky top-0 z-50 shadow-sm'>
      <div className='mx-auto w-full max-w-7xl flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <NavButton href='/home' label='Home' icon={ HomeIcon } className='text-xl' />
          <Link href='/home' className='flex items-center justify-center gap-2 ml-0' title='Home'>
            <h1 className='hidden sm:block text-xl font-bold m-0'>Computer Repair Shop</h1>
          </Link>
        </div>
        <div className='flex items-center gap-2 sm:gap-x-4'>
          {/* <NavButton href='/tickets' label='Tickets' icon={ File } className='text-2xl' />
          <NavButton href='/customers' label='Customers' icon={ UsersRound } className='text-2xl' /> */}
          <Link href='/tickets' title='Tickets' className='flex items-center justify-between space-x-0.5 group'>
            <File className='p-1 h-7.5 w-7.5 sm:h-8 sm:w-8 rounded-full cursor-pointer hover:bg-gray-700/10 transition duration-500 ease-in-out' />
            <span className='hidden sm:block text-xl text-neutral-900/50 group-hover:text-neutral-950 dark:text-neutral-200/50 dark:group-hover:!text-neutral-200 transition duration-500 ease-in-out'>Tickets</span>
          </Link>
          <Link href='/customers' title='Customers' className='flex items-center justify-between space-x-0.5 group'>
            <UsersRound className='p-1 h-7.5 w-7.5 sm:h-8 sm:w-8 rounded-full cursor-pointer hover:bg-gray-700/10 transition duration-500 ease-in-out' />
            <span className='hidden sm:block text-xl text-neutral-900/50 group-hover:text-neutral-950 dark:text-neutral-200/50 dark:group-hover:!text-neutral-200 transition duration-500 ease-in-out'>Customers</span>
          </Link>

          <ModeToggle />
          <Button variant='ghost' size='icon' asChild aria-label='LogOut' title='LogOut' className=''>
            <LogoutLink>
              <LogOut className='h-5 w-5 rounded-full' /> Logout
            </LogoutLink>
          </Button>
        </div>
      </div>
    </header>
  );
};
