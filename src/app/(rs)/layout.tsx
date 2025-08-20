import { Header } from '@/components/header';
import React from 'react'


type RSLayoutProps = {
  children: React.ReactNode;
};

const RSLayout = ({ children }: RSLayoutProps) => {
  return (
    <div className='mx-auto w-full max-w-7xl'>
      <Header />
      <div className='px-4 py-2'>
        { children }
      </div>
    </div>
  );
};

export default RSLayout;
