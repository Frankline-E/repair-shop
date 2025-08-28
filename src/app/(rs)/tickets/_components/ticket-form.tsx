'use client';

import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { useAction } from 'next-safe-action/hooks';
import { zodResolver } from '@hookform/resolvers/zod';

import { Form } from '@/components/ui/form';
import { Button } from '@/components/ui/button';

import { InputWithLabel } from '@/components/inputs/input-with-label';
import { SelectWithLabel } from '@/components/inputs/select-with-label';
import { TextareaWithLabel } from '@/components/inputs/textarea-with-label';

import { type SelectCustomerSchemaType } from "@/zod-schemas/customer.schema";
import { insertTicketSchema, type InsertTicketSchemaType, type SelectTicketSchemaType } from '@/zod-schemas/ticket.schema';
import { CheckboxWithLabel } from '@/components/inputs/checkbox-with-label';

import { saveTicketAction } from '@/app/actions/ticket.actions/create-ticket-action/save-ticket-action';
import { DisplayServerActionResponse } from '@/components/display-server-action-response';
// import { createTicket } from '@/app/actions/ticket.actions/create-ticket-action';
// import { useAction } from '@/hooks/use-action.hook';
import { LoaderCircle } from 'lucide-react';


type Tech = {
  id: string,
  description: string,
};

type TicketFormType = {
  customer: SelectCustomerSchemaType,
  ticket?: SelectTicketSchemaType,
  techs?: Tech[],
  isEditable?: boolean,
};

const TicketForm = ({ customer, ticket, techs, isEditable=true }: TicketFormType) => {
  const isManager = Array.isArray(techs);
  const defaultValues: InsertTicketSchemaType = {
    id:           ticket?.id ?? '(New)',
    customerId:   ticket?.customerId ?? customer.id,
    title:        ticket?.title ?? '',
    description:  ticket?.description ?? '',
    completed:    ticket?.completed ?? false,
    tech:         ticket?.tech ?? 'new-ticket@example.com',
  };

  const form = useForm<InsertTicketSchemaType>({
    mode: 'onBlur',
    resolver: zodResolver(insertTicketSchema),
    defaultValues,
  });

  const { 
    execute: executeSave, 
    isPending: isSaving, 
    result: saveResult, 
    reset: resetSaveAction
  } = useAction(saveTicketAction, { onSuccess: (response) => handleOnCreateSuccess(response), onError: (error) => handleOnCreateError(error) });

  const handleOnCreateSuccess = ({ data }: {data: {message: string}}) => {
    //console.log('CREATE_RESPONSE: ', data);
    // toast user
    if(data?.message) toast.success(data.message);
    // toast.success(`Ticket ${data.id } created successfully.`)
  };

  const handleOnCreateError = (error: unknown) => {
    // console.log('CREATE_RESPONSE_ERROR: ', error);
    // toast user
    if(error) toast.error('Something went wrong.');
  };

  const handleFormSubmit = async(data: InsertTicketSchemaType) => {
    // console.log(data);
    resetSaveAction();
    executeSave(data);
  };
  // console.log('SAVE_RESULT:: ', saveResult);
  return (
    <div className='flex flex-col gap-1 sm:px-8'>
      <DisplayServerActionResponse result={saveResult} />
      <div className='mb-10 md:mb-20'>
        <h2 className='text-2xl font-bold'>
          {/* {ticket?.id ? 'Edit' : 'New'} Ticket { ticket?.id ? `"${ticket?.id}"` : 'Form' } */}
          {ticket?.id && isEditable ? `Edit Ticket ${ticket.id}` : ticket?.id ? `View Ticket ${ticket.id}` : 'New Ticket Form'}
        </h2>
      </div>
      <Form {...form}>
        <form onSubmit={ form.handleSubmit(handleFormSubmit) } className='flex flex-col md:flex-row gap-4 md:gap-8'>
          <div className='flex flex-col gap-4 w-full max-w-xs mx-auto'>
            <InputWithLabel<InsertTicketSchemaType> fieldTitle='Title' nameInSchema='title' disabled={!isEditable} />
            {/* TODO: Only Admins can asign tech */}
            {isManager? (
              <SelectWithLabel<InsertTicketSchemaType> fieldTitle='Tech ID' nameInSchema='tech' data={[{id: 'new-ticket@example.com', description: 'new-ticket@example.com'}, ...techs]} />
            ) : (
              <InputWithLabel<InsertTicketSchemaType> fieldTitle='Tech' nameInSchema='tech' readOnly={true} disabled />
            )}
            {ticket?.id ? (
              <CheckboxWithLabel<InsertTicketSchemaType> fieldTitle='Completed' nameInSchema='completed' message='Yes' disabled={!isEditable} className='w-5 h-5' />
            ) : null}
            <div className='mt-4 space-y-2'>
              <h3 className='text-lg'>Customer Info</h3>
              <hr className='w-4/5' />
              <p>{ customer?.firstName } { customer.lastName }</p>
              <p>{ customer.address1 }</p>
              { customer.address2 && <p>{ customer.address2 }</p> }
              <p>{ customer.city }, {customer.state}, {customer.zip}</p>
              <hr className='w-4/5' />
              <p>{ customer.email }</p>
              <p>{ customer.phone }</p>
            </div>
          </div>
          <div className='flex flex-col gap-4 w-full max-w-xs mx-auto sm:max-w-[30rem]'>
            <TextareaWithLabel<InsertTicketSchemaType> fieldTitle='Description' nameInSchema='description' disabled={!isEditable} className='h-80 sm:h-96 resize-none' />
            {isEditable ? (
              <div className='flex gap-2'>
                <Button type='submit' variant='default' title='Save' disabled={isSaving} className='w-3/4 md:w-5/6'>
                  {isSaving ? (
                    <>
                      <LoaderCircle className='animate-spin' /> Saving...
                    </>
                  ): 'Save'}
                </Button>
                <Button type='button' variant='destructive' title='Reset' onClick={() => { form.reset(defaultValues); resetSaveAction(); }} className='ml-auto'>Reset</Button>
              </div>
            ) : null}
          </div>
        </form>
      </Form>
    </div>
  );
};

export { TicketForm };
