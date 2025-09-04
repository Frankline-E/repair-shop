import { useEffect } from 'react';
import { useRouter } from 'next/navigation';


export const usePolling = (ms: number = 60000, searchParam: string | null) => {
  const router = useRouter();

  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log('Interval running');
      if(!searchParam) {
        console.log('Refreshing data.');
        router.refresh()
      }
    }, ms);

    return () => clearInterval(intervalId);
  }, [ searchParam, ms ]) // eslint-disable-line react-hooks/exhaustive-deps
};
