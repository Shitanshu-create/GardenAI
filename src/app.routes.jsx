import { createBrowserRouter } from "react-router";
import Login from "./features/Authentication/Pages/login.jsx";
import Register from "./features/Authentication/Pages/register.jsx";
import Protected from "./features/Authentication/Components/protected.jsx";
import PlantApp from "./features/plantAI/PlantApp.jsx";

export const router = createBrowserRouter([
    {
        path: "/",
        element:<Protected> <PlantApp /> </Protected>
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
]);