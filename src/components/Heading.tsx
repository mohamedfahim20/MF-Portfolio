import { motion } from 'framer-motion'

/** Section heading with a line that draws itself underneath. */
export default function Heading({ title, sub, as: Tag = 'h1' }: { title: string; sub?: string; as?: 'h1' | 'h2' }) {
  return (
    <div className="mb-10 md:mb-14">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <Tag className={Tag === 'h1' ? 'text-4xl font-semibold tracking-tight md:text-6xl' : 'text-3xl font-semibold tracking-tight md:text-4xl'}>
          {title}
        </Tag>
      </motion.div>
      <svg className="mt-3 h-4 w-44 text-leaf" viewBox="0 0 176 16" fill="none" aria-hidden="true">
        <motion.path
          d="M1 10 C40 2, 70 2, 100 9 S150 14, 175 5"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
        />
      </svg>
      {sub && <p className="mt-4 max-w-xl text-sage">{sub}</p>}
    </div>
  )
}
