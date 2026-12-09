import { motion, useReducedMotion } from 'framer-motion'
import { Container } from './primitives'

/** The light opening band every non-home page starts with: copy beside a photo. */
export function PageHero({
  eyebrow,
  title,
  lede,
  image,
}: {
  eyebrow: string
  title: string
  lede?: string
  /** Optional: without one, the band is text only. */
  image?: string
}) {
  const reduce = useReducedMotion()

  return (
    <section className="bg-cream pt-24 lg:pt-28">
      <Container size="wide" className="py-12 lg:py-16">
        <div
          className={
            image
              ? 'grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16'
              : 'max-w-3xl'
          }
        >
          <motion.div
            className="max-w-xl"
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
            {lede && <p className="mt-6 max-w-lg text-lg text-stone">{lede}</p>}
          </motion.div>

          {image && (
            <motion.div
              className="overflow-hidden"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src={image}
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                width={1200}
                height={800}
                className="aspect-3/2 w-full object-cover"
              />
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  )
}
