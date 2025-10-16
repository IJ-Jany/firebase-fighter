import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Profile from "../pages/Profile";
import SignIn from "../pages/SignIn";
import SignOut from "../pages/signOut";

export const router = createBrowserRouter([
    {
        path:'/',
        Component:MainLayout,
        children:[
            {
                path:'/',
                Component:Home
            },
             {
                path:'/about',
                Component:About
            },
             {
                path:'/profile',
                Component:Profile
            },
             {
                path:'/signin',
                Component:SignIn
            },
             {
                path:'/signout',
                Component:SignOut
            },

        ]
    }
])