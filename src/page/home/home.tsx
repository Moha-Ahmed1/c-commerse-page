import CategoryPage from "../../compnants/category"
import { HeroSection } from "../../compnants/HeroSection"
import ProductsPage from "../../compnants/products"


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
