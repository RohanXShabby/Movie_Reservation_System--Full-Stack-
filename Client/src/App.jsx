import React, { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import HomeLayout from "./components/layout/HomeLayout.jsx";
import ErrorPage from "./pages/ErrorPage.jsx";
import RouteFallback from "./components/UI/RouteFallback.jsx";
const HomePage = lazy(() => import("./pages/HomePage.jsx"));
const AccountPage = lazy(() => import("./pages/AccountPage.jsx"));
const MoviesPage = lazy(() => import("./pages/MoviesPage.jsx"));
const TicketPage = lazy(() => import("./pages/TicketPage.jsx"));
const LoginPage = lazy(() => import("./pages/LoginPage.jsx"));
const RegisterPage = lazy(() => import("./pages/RegisterPage.jsx"));
const CheckYourEmail = lazy(() => import("./components/UI/CheckYourEmail.jsx"));
const VerifiedSuccess = lazy(() => import("./components/UI/VerifiedSuccess.jsx"));
const EmailforOTP = lazy(() => import("./pages/EmailforOTP.jsx"));
const EnterOTP = lazy(() => import("./pages/EnterOTP.jsx"));
const PasswordReset = lazy(() => import("./pages/PasswordReset.jsx"));
const AdminPanel = lazy(() => import("./pages/AdminPanel.jsx"));
const MoviesBookingPage = lazy(() => import("./pages/MoviesBookingPage.jsx"));
const TicketBookingPage = lazy(() => import("./pages/TicketBookingPage.jsx"));
const DiscoverPage = lazy(() => import("./pages/DiscoverPage.jsx"));
const MockSeatSelectionPage = lazy(() => import("./pages/MockSeatSelectionPage.jsx"));
const SelectSeats = lazy(() => import("./components/UI/SelectSeats.jsx"));
import { getAllMovie, getMovieById, getTheatersByMovie } from "./api/user.api.js";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout />,
      errorElement: <ErrorPage />,
      children: [
        { path: "/", element: <HomePage />, loader: getAllMovie },
        { path: "/account", element: <AccountPage /> },
        { path: "/movies/book-tickets/:id/:theaterId/:ScreenId/:showId", element: <SelectSeats /> },
        { path: "/movies/book-tickets/:id/mock/:showId", element: <MockSeatSelectionPage /> },
        { path: "/movies/book-tickets/:id", element: <TicketBookingPage />, loader: getTheatersByMovie },
        { path: "/movies/:id", element: <MoviesBookingPage />, loader: getMovieById },
        { path: "/movies", element: <MoviesPage />, loader: getAllMovie },
        { path: "/discover", element: <DiscoverPage /> },
        { path: "/tickets", element: <TicketPage /> },
        { path: "/admin", element: <AdminPanel /> },
        { path: "/checkmail", element: <CheckYourEmail /> },
        { path: "/verifiedstatus", element: <VerifiedSuccess /> },
        { path: "/login", element: <LoginPage /> },
        { path: "/register", element: <RegisterPage /> },
        { path: "/emailforotp", element: <EmailforOTP /> },
        { path: "/enterotp", element: <EnterOTP /> },
        { path: "/password-reset", element: <PasswordReset /> },
      ],
    }
  ]);

  return (
    <AuthProvider>
      <Suspense fallback={<RouteFallback />}>
        <RouterProvider router={router} />
      </Suspense>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        style={{
          '--toastify-color-success': '#10B981',
          '--toastify-color-error': '#EF4444',
          '--toastify-color-warning': '#F59E0B',
          '--toastify-color-info': '#3B82F6',
          '--toastify-text-color-dark': '#FFFFFF',
          '--toastify-color-dark': '#30475e',
        }}
      />
    </AuthProvider>
  );
}

export default App;
