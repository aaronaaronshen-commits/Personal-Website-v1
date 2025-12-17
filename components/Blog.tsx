'use client'

import { motion } from 'framer-motion'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  date: string
  category: string
}

// Placeholder blog posts - you can replace these with real content
const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Intersection of Economics and Data Analytics',
    excerpt: 'Exploring how modern data science techniques are transforming economic analysis and business decision-making.',
    date: 'Coming Soon',
    category: 'Economics'
  },
  {
    id: '2',
    title: 'Lessons from Public Accounting',
    excerpt: 'Reflections on my internship experiences and key takeaways from working in audit and advisory services.',
    date: 'Coming Soon',
    category: 'Career'
  },
  {
    id: '3',
    title: 'Building Financial Models in Excel',
    excerpt: 'A practical guide to creating robust financial models for business analysis and forecasting.',
    date: 'Coming Soon',
    category: 'Finance'
  }
]

export default function Blog() {
  return (
    <section id="blog" className="py-24 px-6 sm:px-8 lg:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 mb-4 tracking-tight">
            Blog
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto font-light">
            Thoughts on economics, finance, and career development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 cursor-pointer transition-all hover:shadow-lg"
            >
              <div className="mb-4">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                  {post.category}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {post.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {post.excerpt}
              </p>
              <p className="text-sm text-gray-400">{post.date}</p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600">
            More posts coming soon. Check back for insights on economics, finance, and career growth.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

