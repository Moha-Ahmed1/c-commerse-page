import { Button } from "../../components/ui/button"

export default function AboutPage() {
  return (
    <section className="bg-gray-50 min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto space-y-20">

        {/* HERO SECTION */}
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            About Hanad <span className="text-purple-600">Style</span>
          </h1>
          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            Hanad Style is a premium fashion brand dedicated to delivering
            elegance, confidence, and modern design. We curate high-quality
            collections that redefine everyday fashion.
          </p>
        </div>

        {/* STORY SECTION */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <img
            src="https://i.pinimg.com/736x/55/72/f7/5572f792fe236c6ad28740ed72a83c89.jpg"
            alt="Fashion brand"
            className="rounded-3xl shadow-lg object-cover h-96 w-full"
          />

          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">
              Our Story
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Founded with a passion for style and creativity, Hanad Style
              was created to bring timeless fashion and modern elegance
              together. Our mission is to empower individuals through
              clothing that expresses confidence and personality.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Every collection is carefully designed to ensure quality,
              comfort, and sophistication for today’s fashion lovers.
            </p>

            <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8">
              Shop Collection
            </Button>
          </div>
        </div>

        {/* VALUES SECTION */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
          
          <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Quality First
            </h3>
            <p className="text-gray-600 text-sm">
              We use premium materials to ensure long-lasting and
              comfortable fashion pieces.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Modern Design
            </h3>
            <p className="text-gray-600 text-sm">
              Our designs blend modern trends with timeless elegance.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Customer Focus
            </h3>
            <p className="text-gray-600 text-sm">
              We prioritize customer satisfaction in every detail.
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}
