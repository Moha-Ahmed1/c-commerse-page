
import { createBrowserRouter,Outlet } from "react-router-dom";




import { Login } from "../page/loginpage/login";


import Home from "../home/home";
import AboutPage from "@/page/About/AboutPage";
import CategoryPage from "@/page/Category/category";
import { Header } from "@/compnants/Utlits/header";
import { Footer } from "@/compnants/Utlits/foorter";
import { SignUp } from "@/page/loginpage/SignUp";
import ProductsPage from "@/page/products/products";

const Router=()=>{
    return(
        <div>
<Header/>
<Outlet/>
<Footer/>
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
           {
            path:'/signup',
            element:<SignUp/>
         },
    ]
}



])