import { Button } from "../../components/ui/button"

export default function CategoryPage() {
  const categories = [
    {
      name: "Men Collection",
      image:
        "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800",
      items: "120+ Items",
    },
    {
      name: "Women Collection",
      image:
        "https://i.pinimg.com/1200x/14/9b/1e/149b1eddcc91c1f68915591e42a819d7.jpg",
      items: "95+ Items",
    },
    {
      name: "Shoes",
      image:
        "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800",
      items: "60+ Items",
    },
    {
      name: "Accessories",
      image:
        "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800",
      items: "40+ Items",
    },
  ]

  return (
    <section className="bg-gray-50 min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <h1 className="text-4xl font-bold text-gray-900">
            Shop by Category
          </h1>
          <p className="text-gray-600 mt-3">
            Explore Hanad Stayle premium collections
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group relative rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-500"
            >
              {/* Image */}
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-80 object-cover group-hover:scale-110 transition duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>

              {/* Content */}
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold">
                  {category.name}
                </h3>
                <p className="text-sm opacity-80">
                  {category.items}
                </p>

                <Button className="mt-4 bg-white text-black hover:bg-purple-600 hover:text-white rounded-full px-6">
                  Explore
                </Button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
