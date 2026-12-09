import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Seo } from '../components/Seo'
import { ButtonLink, Container, Reveal, SectionHeading } from '../components/primitives'
import { eventTypes, homeHighlights, process, site, workshops, workshopsCertificate } from '../data/site'

/* ---------------------------------------------------------------- Hero */

function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="overflow-hidden bg-cream pt-24 lg:pt-28">
      <Container size="wide" className="py-12 lg:py-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <motion.div
            className="max-w-2xl"
            initial={reduce ? false : { opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="eyebrow">Ashburn, Virginia &middot; Est. 2019</p>

            <h1 className="mt-6 text-[2.6rem] leading-[1.04] sm:mt-7 sm:text-7xl lg:text-[5.2rem]">
              Creating
              <span className="block italic text-gold-600">Unforgettable</span>
              Memories
            </h1>

            <p className="mt-7 max-w-xl leading-relaxed text-stone sm:mt-9 sm:text-lg">
              {site.intro} Weddings, engagements, balloon installations and every kind of
              celebration, planned end to end, so the only thing left for you to do is
              enjoy them.
            </p>

            <div className="mt-9 flex flex-wrap gap-4 sm:mt-11">
              <ButtonLink to="/contact">Start Planning</ButtonLink>
              <ButtonLink to="/gallery" tone="outline">
                View the Gallery
              </ButtonLink>
            </div>
          </motion.div>

          <motion.div
            className="relative pb-10 sm:pb-14"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src="/images/work/floral-arch-sea.jpg"
              alt="A couple dancing under a white floral arch by the sea at sunset"
              fetchPriority="high"
              width={1212}
              height={1460}
              className="ml-auto aspect-4/5 w-full object-cover sm:w-[85%]"
            />
            <img
              src="/images/work/sage-balloon-garland.jpg"
              alt="A sage green, white and gold balloon garland on a round backdrop"
              width={896}
              height={831}
              className="absolute bottom-0 left-0 hidden aspect-square w-44 border-8 border-cream object-cover sm:block lg:w-56"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

/* --------------------------------------------------------------- Intro */

function Welcome() {
  return (
    <section className="bg-ivory py-24 lg:py-32">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal className="relative">
            <img
              src="/images/work/table-candles.jpg"
              alt="A round reception table with a tall gold candelabra and gold chargers"
              width={1200}
              height={1600}
              loading="lazy"
              className="aspect-4/5 w-full object-cover"
            />
            <img
              src="/images/work/gold-place-setting.jpg"
              alt=""
              width={400}
              height={400}
              loading="lazy"
              aria-hidden="true"
              className="absolute -right-4 -bottom-10 hidden aspect-square w-44 border-8 border-ivory object-cover sm:block lg:-right-12 lg:w-56"
            />
          </Reveal>

          <Reveal delay={0.12}>
            <p className="eyebrow">Welcome</p>
            <h2 className="mt-5 text-4xl sm:text-5xl lg:text-[3.5rem]">
              Where hospitality meets
              <span className="italic text-gold-600"> high design</span>
            </h2>
            <div className="mt-8 space-y-5 text-[1.0625rem] leading-relaxed text-stone">
              <p>
                {site.legalName} was founded by {site.founder} out of a simple passion for
                helping people, and a conviction that the biggest days of your life
                should be enjoyable for you, not just for your guests.
              </p>
              <p>
                We work with the best vendors in Northern Virginia, including our own
                sweets partner, and offer some of the most gorgeous
                venues around. Budget consultation, vendor coordination,
                design, and day-of management all sit with us.
              </p>
            </div>

            <dl className="mt-11 grid grid-cols-3 gap-6 border-t border-sand pt-9">
              {[
                ['150+', 'Events planned'],
                ['40+', 'Trusted vendors'],
                ['5.0', 'Average rating'],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-[family-name:var(--font-display)] text-4xl text-gold-600">
                    {value}
                  </dt>
                  <dd className="mt-1.5 text-xs tracking-[0.14em] text-stone uppercase">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>

            <ButtonLink to="/about" tone="outline" className="mt-11">
              Meet {site.founder.split(' ')[0]}
            </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------- Event types */

function EventTypes() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <Container size="wide">
        <SectionHeading
          eyebrow="What we plan"
          title={
            <>
              Every celebration, <span className="italic text-gold-600">handled</span>
            </>
          }
          lede="Four things we do more than anything else. If your occasion is not on this list, we would still love to hear about it."
        />

        <ul className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {eventTypes.map((type, i) => (
            <Reveal as="li" key={type.slug} delay={i * 0.08}>
              <Link
                to="/services"
                className="group block h-full bg-ivory transition-shadow duration-700 hover:shadow-[0_28px_60px_-32px_rgba(28,26,23,0.45)]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={type.image}
                    alt={type.alt}
                    width={600}
                    height={640}
                    loading="lazy"
                    className="aspect-4/5 w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-107"
                  />
                  <span className="absolute inset-0 bg-espresso/0 transition-colors duration-700 group-hover:bg-ivory/10" />
                </div>
                <div className="px-7 pt-7 pb-9">
                  <h3 className="text-2xl transition-colors duration-500 group-hover:text-gold-600">
                    {type.title}
                  </h3>
                  <p className="mt-3.5 text-sm leading-relaxed text-stone">{type.blurb}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.68rem] tracking-[0.2em] text-gold-600 uppercase">
                    Explore
                    <span className="block h-px w-6 bg-gold-500 transition-all duration-500 group-hover:w-10" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------ Process */

function Process() {
  return (
    <section className="bg-blush/35 py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              A calm, <span className="italic text-gold-600">unhurried</span> process
            </>
          }
          lede="Four steps between the first conversation and the last song."
        />

        <ol className="mt-16 grid gap-px overflow-hidden border border-sand bg-sand sm:grid-cols-2 lg:grid-cols-4">
          {process.map((item, i) => (
            <Reveal as="li" key={item.step} delay={i * 0.09} className="bg-ivory p-9">
              <span className="font-[family-name:var(--font-display)] text-5xl text-gold-500/60">
                {item.step}
              </span>
              <h3 className="mt-5 text-2xl">{item.title}</h3>
              <p className="mt-3.5 text-sm leading-relaxed text-stone">{item.body}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------- Testimonial */

const testimonials = [
  {
    quote:
      "Ola is absolutely amazing, and her team made my special day incredibly easy. I will be recommending her to all my friends for all their party planning needs.",
    name: 'Jonathan',
    photo: '/images/testimonials/jonathan.jpg',
  },
  {
    quote:
      'The most professional and talented team that makes you save time, energy with less anxiety and stress on your phenomenal memorable wedding!',
    name: 'Joelle',
    event: 'Wedding',
    photo: '/images/testimonials/joelle.jpg',
  },
  {
    quote:
      "I really can't thank you enough for the AMAZING birthday party you organized for me. Everything turned out to be better than I could have imagined. I just wanted you to know how much I and my guests enjoyed it, you did a great job!",
    name: 'Afa',
    event: 'Birthday',
    photo: '/images/testimonials/afa.jpg',
  },
  {
    quote:
      "Katalayya's events did an amazing job organizing my son's graduation party. Your attention to detail ensured the success of the party, and all guests had a great time. I appreciate your hard work, and I will definitely contact you again in the future.",
    name: 'Yara',
    event: 'Graduation party',
    photo: '/images/testimonials/yara.jpg',
  },
]

function Testimonial() {
  return (
    <section className="bg-ivory py-24 lg:py-32">
      <Container size="wide">
        <SectionHeading
          eyebrow="Kind words"
          title={
            <>
              What <span className="italic text-gold-600">clients</span> say
            </>
          }
        />
        <ul className="mt-16 grid gap-px overflow-hidden border border-sand bg-sand sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 0.08} className="bg-ivory p-9 sm:p-10">
              <img
                src={t.photo}
                alt=""
                aria-hidden="true"
                width={56}
                height={56}
                loading="lazy"
                className="size-14 rounded-full object-cover"
              />
              <p className="mt-6 text-[1.05rem] leading-relaxed text-stone">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-6">
                <span className="eyebrow">
                  {t.name}
                  {t.event ? `, ${t.event}` : ''}
                </span>
              </footer>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ------------------------------------------------- Training promo */

function TrainingPromo() {
  return (
    <section className="bg-sand/45 py-24 lg:py-32">
      <Container size="wide">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <img
              src="/images/work/balloon-training.jpg"
              alt="A Katalayya's Events team member building a pink and chrome balloon installation"
              width={900}
              height={675}
              loading="lazy"
              className="aspect-4/3 w-full object-cover"
            />
            <span className="absolute top-5 left-5 bg-ivory px-4 py-2 text-[0.65rem] font-medium tracking-[0.22em] text-gold-600 uppercase">
              Coming soon
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow">Training &amp; certification</p>
            <h2 className="mt-5 text-4xl sm:text-5xl lg:text-[3.4rem]">
              Learn the craft
              <span className="block italic text-gold-600">behind the celebration</span>
            </h2>
            <p className="mt-7 text-[1.0625rem] leading-relaxed text-stone">
              {site.founder.split(' ')[0]} is opening her studio to students. Hands-on
              courses for beginners and aspiring planners alike, taught from real events.
            </p>

            <ul className="mt-9 space-y-4 border-t border-espresso/10 pt-8">
              {workshops.map((w) => (
                <li key={w.title} className="flex items-start gap-4 text-[0.95rem] text-bark">
                  <span
                    className="mt-2.5 block size-1.5 shrink-0 rotate-45 bg-gold-500"
                    aria-hidden="true"
                  />
                  {w.title}
                </li>
              ))}
              <li className="flex items-start gap-4 text-[0.95rem] text-stone italic">
                <span className="mt-2.5 block size-1.5 shrink-0 rotate-45 bg-gold-500/50" aria-hidden="true" />
                and more to come
              </li>
            </ul>

            <p className="mt-8 text-sm font-medium text-bark">{workshopsCertificate}</p>

            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink to="/contact">Join the waitlist</ButtonLink>
              <ButtonLink to="/services" tone="outline">
                See the courses
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* -------------------------------------------------------- Gallery strip */

function GalleryStrip() {
  const preview = homeHighlights

  return (
    <section className="bg-cream pt-24 pb-24 lg:pt-32 lg:pb-32">
      <Container size="wide">
        <SectionHeading
          eyebrow="Recent work"
          title={
            <>
              Moments we have <span className="italic text-gold-600">built</span>
            </>
          }
        />
        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {preview.map((img, i) => (
            <Reveal as="li" key={img.src} delay={(i % 3) * 0.08} className="overflow-hidden">
              <img
                src={img.src}
                alt={img.alt}
                width={600}
                height={450}
                loading="lazy"
                className="aspect-4/3 w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-106"
              />
            </Reveal>
          ))}
        </ul>
        <div className="mt-14 text-center">
          <ButtonLink to="/gallery" tone="outline">
            See the full gallery
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- CTA */

/** Closing banner shared by most pages; each page passes its own photo so none repeat. */
export function CallToAction({ image, alt }: { image: string; alt: string }) {
  return (
    <section className="bg-blush/35">
      <Container size="wide" className="py-24 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="max-w-xl">
            <p className="eyebrow">{site.motto}</p>
            <h2 className="mt-5 text-4xl sm:text-5xl lg:text-[3.6rem]">
              Tell us about
              <span className="block italic text-gold-600">your day</span>
            </h2>
            <p className="mt-7 text-stone">
              Consultations are free and there is no obligation. Share your date, your guest
              count and what you have in mind, and we will come back with a plan.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink to="/contact">Book a consultation</ButtonLink>
              <ButtonLink href={site.phoneHref} tone="outline">
                {site.phone}
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <img
              src={image}
              alt={alt}
              width={900}
              height={675}
              loading="lazy"
              className="aspect-4/3 w-full object-cover"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* --------------------------------------------------------------- Page */

export default function Home() {
  return (
    <>
      <Seo
        title="Wedding &amp; Event Planning in Northern Virginia"
        description={`${site.legalName} plans weddings, engagements, gender reveals and corporate events across Northern Virginia. ${site.intro}`}
        path="/"
      />
      <Hero />
      <Welcome />
      <EventTypes />
      <Process />
      <Testimonial />
      <TrainingPromo />
      <GalleryStrip />
      <CallToAction
        image="/images/work/sofa-candles.jpg"
        alt="A cream sofa framed by tall gold candle stands"
      />
    </>
  )
}
