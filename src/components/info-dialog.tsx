'use client';

import React from 'react'
import { BackButton } from './back-button';


type InfoDialogProps = {
  message: string;
};
const InfoDialog = ({ message }: InfoDialogProps) => {
  return (
    <div className='w-full h-[80vh] flex items-center justify-center backdrop-blur-sm'>
      <div className=''>
        <h2 className='text-2xl mb-2'>
          { message }
        </h2> 
        <BackButton title='Go Back' variant='default' className='rounded-xs cursor-pointer' /> 
      </div>
    </div>
  )
}

export {  InfoDialog };
