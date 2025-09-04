// import Link from 'next/link';
import { Hero } from '@/components/hero';

const Home = () => {
  return <Hero />
};

export default Home;


// export default function Home() {
//   return (
//     <div style={{ backgroundImage: "url('/images/wallpaper.jpg')" }} className='relative font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen gap-16 pb- bg-black bg-cover bg-center bg-no-repeat'>
//       <main className='flex flex-col gap-[32px] row-start-2 items-center sm:items-start max-w-5xl mx-auto '>
//         <div className='flex flex-col items-center justify-center gap-6 p-12 rounded-xl bg-black/90 w-[98%] sm:max-w-4xl mx-auto text-white sm:text-2xl text-center shadow-2xl'>
//           <h1 className='text-2xl sm:text-4xl font-bold bg-amber-100 rounded text-amber-500 px-2 py-1'>
//             Lanke Technologies Inc
//           </h1>
//           <address className='text-center'>
//             569 Benfield Road <br/>
//             Sevena Park Maryland MD, 21146
//           </address>
//           <p className='text-center'>
//             Open Dialy: <br />9 a.m - 5:00 p.m
//           </p>
//           <Link href='tel: 4105446020' className='hover:underline'>410-544-6020</Link>
//         </div>
//       </main>
//     </div>
//   );
// };
