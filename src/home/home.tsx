
import { HeroSection } from "../page/Home/HeroSection"

import CategoryPage from "../page/Category/category"
import ProductsPage from "@/page/products/products"


const Home = () => {
  return (
    <div>
      <HeroSection/>
      <CategoryPage/>
      <ProductsPage/>
    </div>
  )
}

export default Home
