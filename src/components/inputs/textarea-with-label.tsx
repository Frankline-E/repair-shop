'use client';

import { TextareaHTMLAttributes } from 'react';
import { useFormContext } from 'react-hook-form';

import { Textarea } from '@/components/ui/textarea';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';


type TextareaProps<S> = {
  fieldTitle: string,
  nameInSchema: keyof S & string,
  className?: string,
} & TextareaHTMLAttributes<HTMLTextAreaElement>;

const TextareaWithLabel = <S, >({ fieldTitle, nameInSchema, className, ...props }: TextareaProps<S>) => {
  const form = useFormContext();

  return (
    <FormField 
      control={form.control} 
      name={nameInSchema} 
      render={({ field }) => (
        <FormItem>
          <FormLabel className='text-base mb-2' htmlFor={nameInSchema}>{ fieldTitle }</FormLabel>
          <FormControl>
            <Textarea 
              id={nameInSchema}
              { ...props }
              { ...field }
              className={`disabled:text-blue-500 dark:disabled:text-yellow-300 disabled:opacity-75 ${className}`}
              // className={`w-full max-w-xs disabled:text-blue-500 dark:disabled:text-gray-500 disabled:opacity-75 ${className}`} 
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}>

    </FormField>
  );
};

export { TextareaWithLabel };
