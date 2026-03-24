import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find(
      (product) => product.id === +params.productId,
    )
    if (!product) {
      throw new Error('Product not found')
    }
    return product
  },
})

function RouteComponent() {
  const product = Route.useLoaderData()

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors mb-10 group"
      >
        <span className="group-hover:-translate-x-1 transition-transform">&larr;</span>
        Back to all products
      </Link>

      <div className="flex flex-col md:flex-row gap-12 items-start">
        {/* Image */}
        <div className="w-full md:w-[55%] shrink-0">
          <div className="w-full aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Details */}
        <div className="w-full md:w-[45%] md:pt-6">
          <span className="inline-block px-3 py-1 bg-brand-100 text-brand-700 text-xs font-semibold rounded-full tracking-widest uppercase mb-4">
            In Stock
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            {product.name}
          </h1>
          <p className="text-gray-500 leading-relaxed mb-8 text-lg">
            {product.description}
          </p>

          <div className="border-t border-gray-100 pt-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-widest font-medium mb-1">Price</p>
                <span className="text-4xl font-extrabold text-gray-900">
                  ${product.price.toLocaleString()}
                </span>
              </div>
            </div>
            <button className="w-full py-4 bg-gray-900 text-white font-semibold rounded-2xl hover:bg-brand-600 transition-colors text-base tracking-wide">
              Add to Cart
            </button>
            <button className="w-full mt-3 py-4 bg-transparent text-gray-700 font-semibold rounded-2xl border border-gray-200 hover:border-gray-400 transition-colors text-base">
              Save for Later
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
