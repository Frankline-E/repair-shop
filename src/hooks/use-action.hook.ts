'use client';

import { useCallback, useState } from 'react';
import { type FieldErrors, type ActionState } from '@/lib/create-safe-action';


type Action<TInput, TOupt> = (data: TInput) => Promise<ActionState<TInput, TOupt>>;
interface UseActionOptions<TOutput> {
  onSuccess?: (data: TOutput) => void,
  onError?: (error: string) => void,
  onComplete?: () => void,
};

const useAction = <TInput, TOutput>(action: Action<TInput, TOutput>, options: UseActionOptions<TOutput> = {}) => {
  const [ fieldErrors, setFieldErrors ] = useState<FieldErrors<TInput> | undefined>(undefined);
  const [ error, setError ] = useState<string | undefined>(undefined);
  const [ data, setData ] = useState<TOutput | undefined>(undefined);
  const [ isLoading, setIsLoading ] = useState<boolean>(false);


  const reset = () => {
    setIsLoading(false);
    setData(undefined);
    setError(undefined);
    setFieldErrors(undefined);
  };

  const execute = useCallback(async(input: TInput) => {
    reset();
    setIsLoading(true);
    try {
      const result = await action(input);
      if(!result) return;
      setFieldErrors(result.fieldErrors);
      if(result.error) { setError(result.error); options.onError?.(result.error); };
      if(result.data) { setData(result.data); options.onSuccess?.(result.data); };
    } catch(error) {
      // console.log('SERVER_ERROR:: ', error);
      //setError(error instanceof Error ? error.message : 'Something went wrong.');
      // if(error) { 
      //   setError(error instanceof Error ? error.message : 'Something went wrong.'); 
      //   options.onError?.(error instanceof Error ? error.message : 'Something went wrong.'); 
      // };
      if(error) { 
        setError('Something went wrong.');
        options.onError?.('Something went wrong.'); 
      };
    } finally { setIsLoading(false); options.onComplete?.(); }
  }, [ action, options ]);

  return { isLoading, execute, fieldErrors, error, data, reset };
};

export { useAction };
