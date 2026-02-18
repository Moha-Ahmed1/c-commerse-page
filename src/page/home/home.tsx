
import { HeroSection } from "./HeroSection"

import CategoryPage from "../Category/category"
import ProductsPage from "../products/products"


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
