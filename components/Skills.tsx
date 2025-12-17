'use client'

import { motion } from 'framer-motion'

interface SkillCategory {
  title: string
  skills: string[]
  color: string
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Soft Skills',
    skills: [
      'Coordination',
      'Project Management',
      'Cross-functional Collaboration',
      'Problem Solving',
      'Time Management',
      'Communication',
      'Adaptability'
    ],
    color: 'bg-blue-50 border-blue-200'
  },
  {
    title: 'Technical Skills',
    skills: [
      'Microsoft Office',
      'Tableau',
      'PowerBI',
      'SQL',
      'Python',
      'Excel Analytics',
      'Financial Modeling'
    ],
    color: 'bg-green-50 border-green-200'
  },
  {
    title: 'Languages',
    skills: [
      'English (Fluent)',
      'Chinese (Fluent)'
    ],
    color: 'bg-purple-50 border-purple-200'
  },
  {
    title: 'Domain Expertise',
    skills: [
      'Financial Accounting',
      'Managerial Accounting',
      'Audit & Assurance',
      'Tax Preparation',
      'SALT Compliance',
      'Data Analytics',
      'Econometrics'
    ],
    color: 'bg-orange-50 border-orange-200'
  }
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 sm:px-8 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 mb-4 tracking-tight">
            Skills
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto font-light">
            A comprehensive toolkit for business and analytics
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl p-8 border-2 ${category.color} transition-all`}
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className="inline-block bg-white px-4 py-2 rounded-full text-sm font-medium text-gray-700 shadow-sm border border-gray-200"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gray-50 rounded-2xl p-8 max-w-3xl mx-auto border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Professional Focus
            </h3>
            <p className="text-gray-600 leading-relaxed">
              With a strong foundation in economics and hands-on experience in accounting,
              audit, and data analytics, I bring a unique blend of analytical thinking and
              practical business acumen to every project. My experience spans from tax
              preparation and financial analysis to complex audit engagements and data-driven
              decision making.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
