import React from 'react';

import { Header } from '@/components/header';


type RSLayoutProps = {
  children: React.ReactNode;
};

const RSLayout = ({ children }: RSLayoutProps) => {
  return (
    <>
      <Header />
      <div className='mx-auto w-full max-w-7xl'>
        <div className='px-4 py-2'>
          { children }
        </div>
      </div>
    </>
  );
};

export default RSLayout;
