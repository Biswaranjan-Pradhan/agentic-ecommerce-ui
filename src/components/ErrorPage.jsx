import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";

export const RouteErrorPage = () => {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : 500;

  return (
    <main>
      <h1>{status} — Something went wrong</h1>
      <p>Please try again or return to the home page.</p>
      <Link to="/">Go to home</Link>
    </main>
  );
};

export const NotFoundPage = () => (
  <main>
    <h1>404 — Page not found</h1>
    <p>The page you requested does not exist.</p>
    <Link to="/">Go to home</Link>
  </main>
);
