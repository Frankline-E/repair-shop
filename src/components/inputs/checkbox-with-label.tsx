'use client';

import { useFormContext } from 'react-hook-form';

import { Checkbox } from '@/components/ui/checkbox';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';


type CheckboxProps<S> = {
  fieldTitle: string,
  nameInSchema: keyof S & string;
  message: string,
  disabled?: boolean,
  className?: string,
};

const CheckboxWithLabel = <S, >({fieldTitle, nameInSchema, message, disabled=false, className}: CheckboxProps<S>) => {
  const form = useFormContext();

  return (
    <FormField 
      control={form.control} 
      name={nameInSchema} 
      render={({ field }) => (
        <FormItem className='w-full flex items-center gap-2'>
          <FormLabel className='text-base w-1/3 mt-2' htmlFor={nameInSchema}>{ fieldTitle }</FormLabel>
          <div className='flex items-center gap-2'>
            <FormControl>
              <Checkbox
                id={nameInSchema}
                { ...field }
                checked={field.value}
                onCheckedChange={field.onChange}
                disabled={disabled}
                className={` ${className}`} 
              />
            </FormControl>
            { message }
          </div>
          <FormMessage />
        </FormItem>
      )}>

    </FormField>
  );
};

export { CheckboxWithLabel };
