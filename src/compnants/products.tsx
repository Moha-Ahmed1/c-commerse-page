import { Button } from "./../components/ui/button"
import { ShoppingCart } from "lucide-react"

export default function ProductsPage() {
  const products = [
    {
      name: "Classic Black Suit",
      price: 120,
      category: "Men",
      image:
        "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800",
    },
    {
      name: "Elegant Summer Dress",
      price: 85,
      category: "Women",
      image:
        "https://i.pinimg.com/1200x/14/9b/1e/149b1eddcc91c1f68915591e42a819d7.jpg",
    },
    {
      name: "Luxury Watch",
      price: 250,
      category: "Accessories",
      image:
        "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800",
    },
    {
      name: "Modern Sneakers",
      price: 95,
      category: "Shoes",
      image:
        "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800",
    },
  ]

  return (
    <section className="bg-gray-50 min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* PAGE HEADER */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">
            Hanad Stayle Collection
          </h1>
          <p className="text-gray-600 mt-3">
            Discover premium fashion curated for modern elegance.
          </p>
        </div>

        {/* FILTER BUTTONS */}
        <div className="flex flex-wrap gap-4 justify-center mb-10">
          <Button variant="outline" className="rounded-full">All</Button>
          <Button variant="outline" className="rounded-full">Men</Button>
          <Button variant="outline" className="rounded-full">Women</Button>
          <Button variant="outline" className="rounded-full">Shoes</Button>
          <Button variant="outline" className="rounded-full">Accessories</Button>
        </div>

        {/* PRODUCTS GRID */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
                />

                <span className="absolute top-4 left-4 bg-purple-600 text-white text-xs px-3 py-1 rounded-full">
                  {product.category}
                </span>
              </div>

              {/* CONTENT */}
              <div className="p-5 space-y-3">
                <h3 className="font-semibold text-lg text-gray-900">
                  {product.name}
                </h3>

                <p className="text-purple-600 font-bold text-lg">
                  ${product.price}
                </p>

                <Button className="w-full bg-gray-900 hover:bg-purple-600 text-white rounded-full transition">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
