import { Link } from "react-router-dom"
import { Button } from "../../components/ui/button"
import { ShoppingBag } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* LOGO */}
        <div className="text-2xl font-bold text-gray-900">
          Hanad <span className="text-purple-600">Style</span>
        </div>

        {/* NAVIGATION */}
        <nav className="hidden md:flex items-center gap-8">
       <Link to={'/'}>
       
          <a href="#" className="text-gray-700 hover:text-purple-600 transition">
            Home
          </a>
          </Link>

          <Link to={"/category"}>

            <a href="#" className="text-gray-700 hover:text-purple-600 transition">
            Category
          </a>
          </Link>

          
        <Link to={'/product'}>
          <a href="#" className="text-gray-700 hover:text-purple-600 transition">
            Product
          </a>
        
        </Link>
        
     <Link to={'/about'}>
      <a href="#" className="text-gray-700 hover:text-purple-600 transition">
            About
          </a>
     </Link>
         
        </nav>

        {/* ACTION BUTTONS */}
        <div className="flex items-center gap-4">
          
      

          <Link to={"/login"}>
              <Button
            variant="ghost"
            className="hidden md:inline-flex text-gray-700 hover:text-purple-500"
          >
            Login
          </Button>
          
          </Link>

    
          <Button
            variant="outline"
            size="icon"
            className="hidden md:flex border-gray-300"
          >
            <ShoppingBag className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
