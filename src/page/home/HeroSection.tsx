import { Button } from '../../components/ui/button'

export function HeroSection() {
  return (
    <section className="bg-green-200/60">
      <div className="bg-white rounded-none md:rounded-3xl shadow-none md:shadow-xl w-full">
        
        <div className="flex flex-col md:flex-row items-center gap-8 p-6 md:p-12">
          
          {/* LEFT CONTENT */}
          <div className="flex flex-col gap-6 md:w-1/2">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
              Premium Fashion <br /> & Style Redefined
            </h1>

            <p className="text-lg text-gray-600">
              StyleHub brings you curated collections of premium clothing 
              & accessories from the world's best designers and brands.
            </p>

            <div className="flex gap-4">
              <Button className="bg-purple-500 hover:bg-purple-600 text-white rounded-full px-8">
                Explore Now
              </Button>

              <Button
                variant="outline"
                className="rounded-full px-8 border-gray-800 text-gray-800"
              >
                View Collection
              </Button>
            </div>

            <div className="flex gap-8 pt-4 text-sm text-gray-600">
              <div>
                <h3 className="text-xl font-bold text-gray-900">15.2K</h3>
                <p>Active Customers</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">4.5K</h3>
                <p>Brands</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">200+</h3>
                <p>Collections</p>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE COLLAGE */}
          <div className="relative md:w-1/2 h-[400px]">
            
            <div className="absolute top-0 left-0 w-52 h-52 rounded-3xl overflow-hidden shadow-lg">
              <img
                src="https://i.pinimg.com/736x/ca/49/bc/ca49bca63ecc215ac0b4d9ef75cd45d3.jpg"
                className="w-full h-full object-cover"
                alt=""
              />
            </div>

            <div className="absolute top-8 right-0 w-52 h-52 rounded-3xl overflow-hidden shadow-lg">
              <img
                src="https://i.pinimg.com/1200x/3c/05/11/3c05114f46887f3be1c7b62b43788f02.jpg"
                className="w-full h-full object-cover"
                alt=""
              />
            </div>

            <div className="absolute bottom-0 left-8 w-52 h-52 rounded-3xl overflow-hidden shadow-lg">
              <img
                src="https://i.pinimg.com/736x/7b/f3/81/7bf381e851668fb0697e24641696a3fa.jpg"
                className="w-full h-full object-cover"
                alt=""
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
