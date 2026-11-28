import {
  asgardeoMiddleware,
  createRouteMatcher,
} from "@asgardeo/nextjs/middleware";

const isProtectedRoutes = createRouteMatcher([
  "/profile",
  "/dashboard",
  "/admin*",
]);

export const proxy = asgardeoMiddleware(async (asgardeo, req) => {
  if (isProtectedRoutes(req)) {
    // If the request is for a protected route, check if the user is authenticated
    //   const isAuthenticated = await req.isAuthenticated();
    //   if (!isAuthenticated) {
    //     // If the user is not authenticated, redirect to the sign-in page
    //     return res.redirect(process.env.NEXT_PUBLIC_ASGARDEO_SIGN_IN_URL || "/sign-in");
    //   }
    return await asgardeo.protectRoute();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
