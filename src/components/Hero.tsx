import { motion } from 'framer-motion';
import {hero} from '../data/portfolioData';

export function Hero() {
  return (
    <motion.section
      className="hero section"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="hero-copy">
        <span className="eyebrow">{hero.eyebrow}</span>
        <h1>{hero.title}</h1>
        <p>{hero.description}</p>

        <div className="cta-row">
          <a className="button primary" href="#projects">
            {hero.actions.primary}
          </a>
        </div>

        <ul className="stats-list" aria-label="Key metrics">
          {hero.stats.map((stat) => (
            <li key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <motion.aside
        className="hero-note"
        initial={{ opacity: 0, scale: 0.96, x: 24 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
      >
        <span className="hero-note-label">A working principle</span>
        <p className="hero-note-quote">
          Good systems should be dependable, understandable, and usable by everyone.
        </p>
        <ul className="hero-principles">
          <li>Reliability shaped by engineering</li>
          <li>Accessibility built into the work</li>
          <li>Interfaces grounded in real needs</li>
        </ul>
      </motion.aside>
    </motion.section>
  )
}
