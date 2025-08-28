'use client';


import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useKindeBrowserClient } from '@kinde-oss/kinde-auth-nextjs'
import { toast } from 'sonner';

import { Form } from '@/components/ui/form';
import { Button } from '@/components/ui/button';

import { InputWithLabel } from '@/components/inputs/input-with-label';
import { SelectWithLabel } from '@/components/inputs/select-with-label';
import { TextareaWithLabel } from '@/components/inputs/textarea-with-label';
import { CheckboxWithLabel } from '@/components/inputs/checkbox-with-label';

import { insertCustomerSchema, type InsertCustomerSchemaType, type SelectCustomerSchemaType } from '@/zod-schemas/customer.schema';

import { STATES } from '@/constants/states-array';

// import { useAction } from 'next-safe-action/hooks'
import { useAction } from '@/hooks/use-action.hook';
import { createCustomer } from '@/app/actions/customer.actions/create-customer-action';
import { DisplayServerActionResponse } from '@/components/display-server-action-response';


type CustomaFormProps = {
  customer?: SelectCustomerSchemaType;
};

const  CustomerForm = ({ customer }: CustomaFormProps) => {
  const { getPermission, getPermissions, isLoading } = useKindeBrowserClient();

  const isManager = !isLoading && getPermission('manager')?.isGranted;
  // Alternatively!
  // const permObj = getPermissions()
  // const isAuthorized = !isLoading && permObj.permissions.some(perm => perm === 'manager' || perm === 'admin');

  const defaultValues: InsertCustomerSchemaType = {
    //id: customer?.id || 0, 
    id: customer?.id,
    firstName:    customer?.firstName ?? '',
    lastName:     customer?.lastName ?? '',
    address1:     customer?.address1 ?? '',
    address2:     customer?.address2 ?? '',
    city:         customer?.city ?? '',
    state:        customer?.state ?? '',
    zip:          customer?.zip ?? '',
    phone:        customer?.phone ?? '',
    email:        customer?.email ?? '',
    notes:        customer?.notes ?? '',
    active:       customer?.active ?? true,
  };

  const form = useForm<InsertCustomerSchemaType>({
    mode: 'onBlur',
    resolver: zodResolver(insertCustomerSchema),
    defaultValues,
  });

  const { execute: executeCreate, isLoading: isCreating, error: createError, fieldErrors: createFieldErrors, data: createResult } = useAction(createCustomer, { onSuccess: (data) => handleOnCreateSuccess(data), onError: (error) => handleOnCreateError(error) })


  const result = {
    data: {
      message: createResult ? `Customer ${createResult.firstName} ${createResult.lastName} created successfully.` : undefined,
    },
    serverError: createError ? createError : undefined,
    validationErrors: createFieldErrors ? createFieldErrors : undefined,
  };

  const handleOnCreateSuccess = (data: SelectCustomerSchemaType) => {
    // toast user
    toast.success(`Customer ${data.firstName } ${data.lastName} created successfully.`)
    // console.log('CREATE_RESPONSE: ', data);
  };

  const handleOnCreateError = (error: string) => {
    // toast user
    toast.error(error);
    // console.log('CREATE_RESPONSE_ERROR: ', error);
  };

  const handleFormSubmit = async(data: InsertCustomerSchemaType) => {
    // console.log(data);
    executeCreate(data);
  };

  return (
    <div className='flex flex-col gap-1 sm:px-8'>
      <DisplayServerActionResponse result={result} />
      <div className='mb-10 md:mb-20'>
        <h2 className='text-2xl font-bold'>
          { customer?.id ? 'Edit' : 'New' } Customer {customer?.id ? `"${customer?.id}"` : 'Form'}
        </h2>
      </div>
      <Form {...form}>
        <form onSubmit={ form.handleSubmit(handleFormSubmit) } className='flex flex-col md:flex-row gap-4 md:gap-8'>
          <div className='flex flex-col gap-4 w-full max-w-xs mx-auto '>
            <InputWithLabel<InsertCustomerSchemaType> fieldTitle='First Name' nameInSchema='firstName' />
            <InputWithLabel<InsertCustomerSchemaType> fieldTitle='Last Name' nameInSchema='lastName' />
            <InputWithLabel<InsertCustomerSchemaType> fieldTitle='Address 1' nameInSchema='address1' />
            <InputWithLabel<InsertCustomerSchemaType> fieldTitle='Address 2' nameInSchema='address2' />
            <InputWithLabel<InsertCustomerSchemaType> fieldTitle='city' nameInSchema='city' />
            <SelectWithLabel<InsertCustomerSchemaType> fieldTitle='State' nameInSchema='state' data={STATES} />
          </div>
          <div className='flex flex-col gap-4 w-full max-w-xs mx-auto sm:max-w-[30rem]'>
            <InputWithLabel<InsertCustomerSchemaType> fieldTitle='Zip Code' nameInSchema='zip'className='' />
            <InputWithLabel<InsertCustomerSchemaType> fieldTitle='Email' nameInSchema='email' className=''/>
            <InputWithLabel<InsertCustomerSchemaType> fieldTitle='Phone' nameInSchema='phone'className='' />
            <TextareaWithLabel<InsertCustomerSchemaType> fieldTitle='Notes' nameInSchema='notes' className='h-40 resize-none' />
            {isLoading ? <p>Loading...</p> : isManager && customer?.id ? (
              <CheckboxWithLabel<InsertCustomerSchemaType> fieldTitle='Active' nameInSchema='active' message='Yes' />
            ) : null}
            <div className='flex gap-2'>
              <Button type='submit' variant='default' title='Save' disabled={ isCreating } className='w-3/4 md:w-5/6'>Save</Button>
              <Button type='button' variant='destructive' title='Reset' onClick={() => form.reset(defaultValues)} className=''>Reset</Button>
            </div>
          </div>
          {/* <p>{JSON.stringify(form.getValues())}</p> */}
        </form>
      </Form>
    </div>
  );
};

export { CustomerForm };
