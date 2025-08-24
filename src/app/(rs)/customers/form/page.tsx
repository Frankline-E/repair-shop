import * as Sentry from '@sentry/nextjs';

import { InfoDialog } from '@/components/info-dialog';
import { getCustomer } from '@/lib/queries/customer.queries/get-customer';


type CustomerFormProps = {
 searchParams: Promise<{[key: string]: string | undefined}>;
};

const CustomerFormPage = async({ searchParams }: CustomerFormProps) => {
  try {
    // Querystring --> /customers/form/?customerId=value or /customers/form/[customerId]
    const { customerId } = await searchParams;

    // Edit Customer Form
    if(customerId) {
      const customer = await getCustomer(customerId);

      if(!customer) return <InfoDialog message={`Customer ID # "${customerId}" not found.`} />
      console.log(customer);
      // Put Customer Form Component.
    } else {
      // New Customer Form Component.
      console.log('New Customer')
    }
  } catch (error) {
    Sentry.captureException(error);
    if(error instanceof Error) throw error;
  }
};

export default CustomerFormPage;
