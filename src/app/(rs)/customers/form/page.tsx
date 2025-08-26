import * as Sentry from '@sentry/nextjs';

import { InfoDialog } from '@/components/info-dialog';
import { getCustomer } from '@/lib/queries/customer.queries/get-customer';
import { CustomerForm }from '../_components/customer-form';


type CustomerFormProps = {
  searchParams: Promise<{[key: string]: string | undefined}>;
};

export const generateMetadata = async({ searchParams }: CustomerFormProps) => {
  const { customerId } = await searchParams;
  if(!customerId) return { title: 'New Customer' };
  return { title: `Edit Customer "${customerId}"` };
};

const CustomerFormPage = async({ searchParams }: CustomerFormProps) => {
  try {
    // Querystring --> /customers/form/?customerId=value or /customers/form/[customerId]
    const { customerId } = await searchParams;

    // Edit Customer Form
    if(customerId) {
      const customer = await getCustomer(customerId);

      if(!customer) return <InfoDialog message={`Customer ID # "${customerId}" not found.`} />
      //console.log(customer);
      // Put Customer Form Component.
      return <CustomerForm customer={ customer } />
    } else {
      // New Customer Form Component.
      //console.log('New Customer')
      return <CustomerForm />
    }
  } catch (error) {
    Sentry.captureException(error);
    //console.error('ERROR:: ', error);
    if(error instanceof Error) throw error;
  }
};

export default CustomerFormPage;
