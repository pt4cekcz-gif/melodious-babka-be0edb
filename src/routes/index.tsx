import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'

export const Route = createFileRoute('/')({
  component: ProductsIndex,
})

function ProductsIndex() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Hero */}
      <div className="text-center mb-20">
        <span className="inline-block px-3 py-1 bg-brand-100 text-brand-700 text-xs font-semibold rounded-full tracking-widest uppercase mb-4">
          New Arrivals
        </span>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-5 leading-tight">
          Products built for <br className="hidden md:block" />
          <span className="text-brand-600">the modern world</span>
        </h1>
        <p className="text-lg text-gray-500 max-w-xl mx-auto">
          Discover our curated collection of premium products, designed with
          quality and purpose.
        </p>
      </div>

      {/* Product List */}
      <div className="space-y-28">
        {products.map((product, index) => (
          <div
            key={product.id}
            className={`flex flex-col md:flex-row items-center gap-12 ${
              index % 2 === 1 ? 'md:flex-row-reverse' : ''
            }`}
          >
            {/* Image */}
            <div className="w-full md:w-[58%] shrink-0">
              <Link
                to="/products/$productId"
                params={{ productId: product.id.toString() }}
                className="block group"
              >
                <div className="w-full aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>
              </Link>
            </div>

            {/* Info Card */}
            <div className="w-full md:w-[42%]">
              <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <p className="text-xs font-semibold text-brand-600 uppercase tracking-widest mb-3">
                  Featured
                </p>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 leading-snug">
                  {product.name}
                </h2>
                <p className="text-gray-500 leading-relaxed mb-6">
                  {product.shortDescription}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-extrabold text-gray-900">
                    ${product.price.toLocaleString()}
                  </span>
                  <Link
                    to="/products/$productId"
                    params={{ productId: product.id.toString() }}
                    className="px-5 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-full hover:bg-brand-600 transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
