'use client';

import { useFormContext } from 'react-hook-form';

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';


type DataObj = {
  id: string,
  description: string,
};

type SelectProps<S> = {
  fieldTitle: string,
  nameInSchema: keyof S & string,
  data: DataObj[],
  className?: string,
  placeholder?: string,
} // & SelectHTMLAttributes<HTMLSelectElement>;

const SelectWithLabel = <S,>({ fieldTitle, nameInSchema, data, className, placeholder='Select' }: SelectProps<S>) => {
  const form = useFormContext();
  // const form = useFormContext<S>();

  return (
    <FormField 
      control={form.control} 
      name={nameInSchema} 
      render={({ field }) => {
        // console.log('FIELD:: ', field);
        return (
          <FormItem>
            <FormLabel className='text-base mb-2' htmlFor={nameInSchema}>{ fieldTitle }</FormLabel>
            <Select {...field}  onValueChange={field.onChange} defaultValue={field.value as string} value={field.value as string} >
              <FormControl>
                <SelectTrigger id={nameInSchema} className={`w-full max-w-xs ${className}`}>
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {data.map((item) => {
                  return (
                    <SelectItem key={`${nameInSchema}_${item.id}`} value={item.id}>
                      { item.description }
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        );
      }}>

    </FormField>
  );
};

export { SelectWithLabel };
