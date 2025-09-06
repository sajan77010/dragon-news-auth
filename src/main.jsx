import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

import HomeLayouts from "./layouts/HomeLayout/HomeLayouts.jsx";
import CategoryNews from "./pages/CategoryNews.jsx";
import AuthLayout from "./layouts/AuthLayout.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayouts></HomeLayouts>,
    children: [
      {
        path: "/category/01",
        element: <Navigate to={"/category/01"}></Navigate>,
      },
      {
        path: "/category/:id",
        element: <CategoryNews></CategoryNews>,
        loader: ({ params }) =>
          fetch(`https://openapi.programming-hero.com/api/news/category/
          ${params.id}`),
      },
    ],
  },

  {
    path: "news",
    element: <h1>news layouts </h1>,
  },
  {
    path: "auth",
    element: <AuthLayout></AuthLayout>,
    children:[
      {
        path: "/auth/login",
        element: <h2>Login</h2>,
      },
      {
        path: "/auth/register",
        element: <h2>Register</h2>,
      },
    ]
  },
  {
    path: "about",
    element: <h1>about me</h1>,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>{<RouterProvider router={router}></RouterProvider>}</StrictMode>
);
