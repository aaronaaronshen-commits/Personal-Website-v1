'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

interface TimelineItem {
  id: string
  year: string
  title: string
  organization: string
  location: string
  description: string[]
  type: 'education' | 'work' | 'volunteer'
}

const timelineData: TimelineItem[] = [
  {
    id: '1',
    year: '2021-2022',
    title: 'Tax Preparer',
    organization: 'Volunteer Income Tax Assistance (VITA) Program',
    location: 'Los Angeles, CA',
    description: [
      'Accurately completed tax returns of over 300 clients using tax software',
      'Ensured compliance with tax codes and maximized refunds',
      'Addressed client questions and concerns, providing clear guidance'
    ],
    type: 'volunteer'
  },
  {
    id: '2',
    year: '2022-2023',
    title: 'Treasurer',
    organization: 'Puente Club, Pasadena City College',
    location: 'Pasadena, CA',
    description: [
      'Secured $10,000 in funding from the school\'s Puente Project',
      'Fully financed a four-day trip to Northern California',
      'Coordinated with club advisors to plan and manage financial budgets'
    ],
    type: 'volunteer'
  },
  {
    id: '3',
    year: '2022-2023',
    title: 'Economics Student Tutor',
    organization: 'Pasadena City College',
    location: 'Pasadena, CA',
    description: [
      'Guided over 200 students in improving their understanding of economics concepts',
      'Awarded as the best Economics Tutor of Year with 98% positive feedback',
      'Recommended by the Economics department faculty'
    ],
    type: 'work'
  },
  {
    id: '4',
    year: '2023',
    title: 'Associate in Science',
    organization: 'Pasadena City College',
    location: 'Pasadena, CA',
    description: [
      'Economics, Natural Science, Business (Honor\'s Program)',
      'Major GPA: 4.00',
      'President\'s Honor List | Dean\'s List: 6 semesters'
    ],
    type: 'education'
  },
  {
    id: '5',
    year: '2025',
    title: 'Assurance Audit Intern',
    organization: 'Eide Bailly',
    location: 'Torrance, CA',
    description: [
      'Contributed to audits of 6 clients across manufacturing, nonprofit, entertainment, and 401(k) sectors',
      'Performed substantive testing on Cash, AR, and PP&E balances, validating $30M+ in assets',
      'Partnered with senior auditors to resolve discrepancies, supporting on-time audit completion'
    ],
    type: 'work'
  },
  {
    id: '6',
    year: '2025',
    title: 'Accounting Service & CFO Advisory Intern',
    organization: 'Frank Rimerman',
    location: 'San Diego, CA',
    description: [
      'Supported 8 SaaS and private clients by drafting internal control policies',
      'Built multi-state SALT compliance matrices in Excel',
      'Reconciled quarterly payroll variances, improving accuracy and regulatory readiness'
    ],
    type: 'work'
  },
  {
    id: '7',
    year: '2025',
    title: 'Bachelor of Art in Economics',
    organization: 'University of California, Los Angeles',
    location: 'Los Angeles, CA',
    description: [
      'Related courses:',
      '• Intermediate Financial Accounting',
      '• Intermediate Managerial Accounting',
      '• Introduction to Econometric',
      '• Data Science for Economist',
      '• Money and Banking',
      '• Investments',
      '• Real Estate Finance',
      '• Macroeconomics',
      '• Tax Principles and Policy',
      '• Analytics in Accounting (Excel)',
      '• Industrial Organization: Theory and Tactics'
    ],
    type: 'education'
  },
  {
    id: '8',
    year: 'Present',
    title: 'Accounting and Finance Rotational Analyst',
    organization: 'The Walt Disney Company',
    location: 'Los Angeles, CA',
    description: [
      'Currently working at The Walt Disney Company',
      'Applying expertise in economics, accounting, and data analytics'
    ],
    type: 'work'
  }
]

export default function About() {
  const [activeItem, setActiveItem] = useState<string | null>(null)
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set())
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const itemId = entry.target.getAttribute('data-item-id')
            if (itemId) {
              setVisibleItems((prev) => new Set(prev).add(itemId))
            }
          }
        })
      },
      { threshold: 0.1 }
    )

    const items = sectionRef.current?.querySelectorAll('[data-item-id]')
    items?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'education':
        return 'bg-gradient-to-r from-cyan-50 to-blue-50 text-cyan-800 border-cyan-200 shadow-cyan-100'
      case 'work':
        return 'bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-800 border-emerald-200 shadow-emerald-100'
      case 'volunteer':
        return 'bg-gradient-to-r from-violet-50 to-purple-50 text-violet-800 border-violet-200 shadow-violet-100'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <section id="about" className="py-24 px-6 sm:px-8 lg:px-12 bg-gradient-to-b from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 mb-4 tracking-tight">
            About
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto font-light">
            My journey in economics, accounting, and finance
          </p>
        </motion.div>

        <div ref={sectionRef} className="relative">
          {/* Timeline Line with gradient */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 transform md:-translate-x-1/2">
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-cyan-400 via-blue-400 to-purple-400 rounded-full"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              style={{ transformOrigin: 'top' }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-transparent blur-sm" />
          </div>

          <div className="space-y-12">
            {timelineData.map((item, index) => (
              <motion.div
                key={item.id}
                data-item-id={item.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={
                  visibleItems.has(item.id)
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }
                }
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10">
                  <motion.div
                    whileHover={{ scale: 1.3 }}
                    animate={visibleItems.has(item.id) ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`w-5 h-5 rounded-full border-2 border-white shadow-lg ${
                      activeItem === item.id
                        ? 'bg-gradient-to-br from-cyan-400 to-blue-600 ring-4 ring-cyan-200'
                        : item.type === 'education'
                        ? 'bg-gradient-to-br from-cyan-300 to-blue-500'
                        : item.type === 'work'
                        ? 'bg-gradient-to-br from-emerald-300 to-teal-500'
                        : 'bg-gradient-to-br from-violet-300 to-purple-500'
                    } transition-all duration-300`}
                  >
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      animate={activeItem === item.id ? {
                        boxShadow: [
                          '0 0 0 0 rgba(6, 182, 212, 0.7)',
                          '0 0 0 10px rgba(6, 182, 212, 0)',
                          '0 0 0 0 rgba(6, 182, 212, 0)'
                        ]
                      } : {}}
                      transition={{ duration: 2, repeat: activeItem === item.id ? Infinity : 0 }}
                    />
                  </motion.div>
                </div>

                {/* Content Card */}
                <div
                  className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                    index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                  }`}
                >
                  <motion.div
                    whileHover={{ y: -6, scale: 1.02 }}
                    className={`bg-white rounded-2xl p-6 shadow-sm border cursor-pointer transition-all backdrop-blur-sm ${
                      activeItem === item.id 
                        ? `shadow-xl border-2 ${item.type === 'education' ? 'border-cyan-300 shadow-cyan-100' : item.type === 'work' ? 'border-emerald-300 shadow-emerald-100' : 'border-violet-300 shadow-violet-100'}`
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                    }`}
                    onClick={() => setActiveItem(activeItem === item.id ? null : item.id)}
                    style={{
                      background: activeItem === item.id 
                        ? item.type === 'education'
                          ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(236, 254, 255, 0.3) 100%)'
                          : item.type === 'work'
                          ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(236, 253, 245, 0.3) 100%)'
                          : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(245, 243, 255, 0.3) 100%)'
                        : 'white'
                    }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <motion.span
                          whileHover={{ scale: 1.05 }}
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium border mb-2 shadow-sm ${getTypeColor(
                            item.type
                          )}`}
                        >
                          {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                        </motion.span>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm font-medium text-gray-700 mb-1">
                          {item.organization}
                        </p>
                        <p className="text-xs text-gray-500 mb-2">{item.location}</p>
                        <p className="text-xs font-medium text-gray-400">{item.year}</p>
                      </div>
                    </div>

                    {activeItem === item.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 pt-4 border-t border-gray-200"
                      >
                        <ul className="space-y-2">
                          {item.description.map((desc, idx) => (
                            <motion.li
                              key={idx}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05 }}
                              className={`text-sm flex items-start ${
                                item.type === 'education' ? 'text-cyan-700' : 
                                item.type === 'work' ? 'text-emerald-700' : 
                                'text-violet-700'
                              }`}
                            >
                              <span className={`mr-2 ${
                                item.type === 'education' ? 'text-cyan-400' : 
                                item.type === 'work' ? 'text-emerald-400' : 
                                'text-violet-400'
                              }`}>•</span>
                              <span>{desc}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    )}

                    {activeItem !== item.id && (
                      <p className="text-xs text-gray-400 mt-3">
                        Click to expand details
                      </p>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 text-center"
        >
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Get in Touch</h3>
            <div className="space-y-3 text-gray-600">
              <p>
                <span className="font-medium">Email:</span>{' '}
                <a
                  href="mailto:aaronaaronshen@gmail.com"
                  className="text-gray-900 hover:underline"
                >
                  aaronaaronshen@gmail.com
                </a>
              </p>
              <p>
                <span className="font-medium">LinkedIn:</span>{' '}
                <a
                  href="https://www.linkedin.com/in/aaron-s-487889327/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-900 hover:underline"
                >
                  Click here to connect with me on LinkedIn
                </a>
              </p>
              <p>
                <span className="font-medium">Location:</span> Los Angeles, CA
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
