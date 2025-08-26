'use client';

import { InputHTMLAttributes } from 'react';
import { useFormContext } from 'react-hook-form';

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'; 
import { Input } from '@/components/ui/input';


type InputProps<S> = { // S -> Schema
  fieldTitle: string,
  nameInSchema: keyof S & string,
  className?: string,
} & InputHTMLAttributes<HTMLInputElement>;

// export function InputWithLabel<S>({ fieldTitle, nameInSchema, className, ...props }: InputProps<S>) {};
export const InputWithLabel = <S,>({fieldTitle, nameInSchema, className, ...props}: InputProps<S>) => {
  const form = useFormContext();

  return (
    <FormField 
      control={form.control} 
      name={nameInSchema} 
      render={({ field }) => (
        <FormItem>
          <FormLabel className='text-base' htmlFor={nameInSchema}>{ fieldTitle }</FormLabel>
          <FormControl>
            <Input 
              id={nameInSchema}
              { ...props }
              { ...field }
              className={`w-full max-w-[30rem] disabled:text-blue-500 dark:disabled:text-yellow-300 disabled:opacity-75 ${className}`} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}>

    </FormField>
  );
};
