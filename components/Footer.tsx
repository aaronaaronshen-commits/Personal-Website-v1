'use client'

export default function Footer() {
  return (
    <footer id="contact" className="py-16 px-6 sm:px-8 lg:px-12 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-semibold mb-4">Aaron Shen</h3>
            <p className="text-gray-400 text-sm">
              UCLA Economics Graduate
              <br />
              Specializing in accounting, finance, and data analytics
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <p>
                <a
                  href="mailto:aaronaaronshen@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  aaronaaronshen@gmail.com
                </a>
              </p>
              <p>
                <a
                  href="tel:6263286856"
                  className="hover:text-white transition-colors"
                >
                  (626) 328-6856
                </a>
              </p>
              <p className="text-gray-400">San Gabriel, CA 91776</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Navigation</h3>
            <div className="space-y-2 text-sm">
              <a
                href="#about"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                About
              </a>
              <a
                href="#skills"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Skills
              </a>
              <a
                href="#blog"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Blog
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Aaron Shen. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

