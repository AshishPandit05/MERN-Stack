import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import RegisterPage from "../features/auth/pages/RegisterPage";
import ProfilePage from "../features/auth/pages/ProfilePage";

const AppRoutes = () => {
  const router = createBrowserRouter([
    {
      path: "/register",
      element: <RegisterPage />,
    },
    {
      path: "/profile",
      element: <ProfilePage />,
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRoutes;
