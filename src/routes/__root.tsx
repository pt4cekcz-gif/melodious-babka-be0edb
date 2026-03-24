import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Product Company' },
    ],
    links: [
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <div className="min-h-screen flex flex-col">
          <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
              <a href="/" className="text-xl font-bold tracking-tight text-gray-900 hover:opacity-80 transition-opacity">
                Product<span className="text-brand-600">Co</span>
              </a>
              <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
                <a href="/" className="hover:text-gray-900 transition-colors">Products</a>
                <a href="#" className="hover:text-gray-900 transition-colors">About</a>
                <a
                  href="#"
                  className="px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-medium hover:bg-gray-700 transition-colors"
                >
                  Contact
                </a>
              </nav>
            </div>
          </header>
          <main className="flex-1">
            {children}
          </main>
          <footer className="bg-gray-900 text-gray-400 py-12 mt-24">
            <div className="max-w-7xl mx-auto px-6 text-center text-sm">
              <p className="font-semibold text-white text-base mb-1">ProductCo</p>
              <p>© {new Date().getFullYear()} All rights reserved.</p>
            </div>
          </footer>
        </div>
        <Scripts />
      </body>
    </html>
  )
}
