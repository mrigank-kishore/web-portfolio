'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { profile } from '@/data/profile'

export default function Experience() {
  const [expanded, setExpanded] = useState<number | null>(null)

  return (
    <section id="experience" className="py-20 px-4 max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-center mb-12"
      >
        Experience
      </motion.h2>
      <div className="space-y-6">
        {profile.timeline.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="glass rounded-lg p-6"
          >
            <button
              type="button"
              className="w-full flex justify-between items-start gap-4 text-left disabled:cursor-default"
              onClick={() => setExpanded(expanded === index ? null : index)}
              aria-expanded={expanded === index}
              disabled={exp.achievements.length === 0}
            >
              <div>
                <h3 className="text-xl font-semibold">{exp.organisation}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{exp.period}</p>
                <p className="text-gray-600 dark:text-gray-300">{exp.summary}</p>
              </div>
              {exp.achievements.length > 0 &&
                (expanded === index ? <ChevronUp size={24} className="shrink-0" /> : <ChevronDown size={24} className="shrink-0" />)}
            </button>
            {expanded === index && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4"
              >
                <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-300">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
