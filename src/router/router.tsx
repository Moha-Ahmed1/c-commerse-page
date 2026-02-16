
import { createBrowserRouter,Outlet } from "react-router-dom";



import { Header } from "../compnants/header"
import { Footer } from "../compnants/foorter";
import ProductsPage from "../compnants/products";
import { LogIn } from "lucide-react";
import { HeroSection } from "../compnants/HeroSection";
import { Login } from "../page/login";
import CategoryPage from "../compnants/category";
import AboutPage from "../compnants/AboutPage";
import Home from "../page/home/home";

const Router=()=>{
    return(
        <div>
<div><Header/></div>
<Outlet/>
<div><Footer/></div>
        </div>
    )
}
export default Router


export const router=createBrowserRouter([
{
    path:"/",
    element:<Router/>,
    children:[
        {
            index:true,
            element:<Home/>       
         },
          {
           path:"/category",
            element:<CategoryPage/>    
         },
         
          {
           path:"/product",
            element:<ProductsPage/>       
         },
         
       
         {
            path:'/about',
            element:<AboutPage/>
         },
           {
            path:'/login',
            element:<Login/>
         },
    ]
}



])