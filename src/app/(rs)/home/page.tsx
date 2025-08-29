import React from 'react';
import { redirect } from 'next/navigation';

// export const metadata = {
//   title: 'Home Page'
// };
const HomePage = () => {
  redirect('/tickets')
  // return (
  //   <div className='animate-appear'>
  //     <h1>Home Page</h1>
  //   </div>
  // );
};

export default HomePage;
