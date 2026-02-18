import { Input } from "../../components/ui/input"
import { Button } from "../..//components/ui/button"
import { Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid gap-12 md:grid-cols-4">

        {/* BRAND */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">
            Hanad <span className="text-purple-500">Stayle</span>
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            Premium fashion collections crafted for modern style lovers. 
            Discover quality, elegance, and confidence in every outfit.
          </p>

          <div className="flex gap-4 pt-2">
            <Facebook className="w-5 h-5 cursor-pointer hover:text-purple-500 transition" />
            <Instagram className="w-5 h-5 cursor-pointer hover:text-purple-500 transition" />
            <Twitter className="w-5 h-5 cursor-pointer hover:text-purple-500 transition" />
          </div>
        </div>

        {/* SHOP */}
        <div>
          <h3 className="text-white font-semibold mb-4">Shop</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer">Men Collection</li>
            <li className="hover:text-white cursor-pointer">Women Collection</li>
            <li className="hover:text-white cursor-pointer">New Arrivals</li>
            <li className="hover:text-white cursor-pointer">Best Sellers</li>
            <li className="hover:text-white cursor-pointer">Accessories</li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h3 className="text-white font-semibold mb-4">Support</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer">Contact Us</li>
            <li className="hover:text-white cursor-pointer">Shipping Info</li>
            <li className="hover:text-white cursor-pointer">Returns</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">Terms & Conditions</li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            Subscribe to our newsletter
          </h3>
          <p className="text-sm text-gray-400 mb-4">
            Get updates on new arrivals and exclusive offers.
          </p>

          <div className="flex gap-2">
            <Input
              placeholder="Enter your email"
              className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
            />
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              Subscribe
            </Button>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-800 mt-12 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Hanad Stayle. All rights reserved.
      </div>
    </footer>
  )
}
