import { NextRequest } from 'next/server';
import { withAuth } from '@kinde-oss/kinde-auth-nextjs/server';
// import { isReactCompilerRequired } from 'next/dist/build/swc/generated-native';


export default withAuth(
  async function middleware(request: NextRequest) { // eslint-disable-line
    //console.log(request)
  },  {
    isReturnedToCurrentPage: true
  }
);

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest|txt)|auth|images|login|$).*)',
    // Always run for API routes
    '/(api|trpc)(.*)', // <-- uncomment this line

    /*
      Match all request paths except the one starting with:
      * - api (API routes)
      * - _next/static (static files)
      * - _next/image (image optimization files)
      * - auth
      * - favicon.ico (favicon file)
      * - robots.tst
      * - images
      * - login
      * - homepage (Represented with $ after begining  /)
      
    */
   // '/((?|api|_next/static|_next/image|auth|favicon.ico|robots.txt|images|login|$).*)',
  ],
};
