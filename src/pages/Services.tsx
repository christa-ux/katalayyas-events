import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { ButtonLink, Container, Reveal, SectionHeading } from '../components/primitives'
import { eventTypes, giftCollections, roya, serviceGroups, workshops, workshopsCertificate } from '../data/site'
import { CallToAction } from './Home'

/** Full-bleed alternating band, one per service group. */
function ServiceGroupBand({
  group,
  flip,
}: {
  group: (typeof serviceGroups)[number]
  flip: boolean
}) {
  return (
    <section id={group.id} className={flip ? 'bg-cream' : 'bg-ivory'}>
      <Container size="wide" className="py-24 lg:py-32">
        <div
          className={`grid items-center gap-14 lg:grid-cols-2 lg:gap-20 ${
            flip ? 'lg:[&>*:first-child]:order-2' : ''
          }`}
        >
          <Reveal>
            <img
              src={group.image}
              alt={group.alt}
              width={900}
              height={1100}
              loading="lazy"
              className="aspect-4/5 w-full object-cover"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow={flip ? 'Celebrations' : 'The big day'}
              title={group.title}
              lede={group.lede}
              align="left"
            />

            <dl className="mt-12 divide-y divide-sand border-t border-sand">
              {group.services.map((service) => (
                <div key={service.name} className="group py-7">
                  <dt className="flex items-baseline gap-4">
                    <span
                      className="mt-2 block size-1.5 shrink-0 rotate-45 bg-gold-500"
                      aria-hidden="true"
                    />
                    <span className="font-[family-name:var(--font-display)] text-2xl text-espresso transition-colors duration-500 group-hover:text-gold-600">
                      {service.name}
                    </span>
                  </dt>
                  <dd className="mt-2.5 pl-[1.625rem] text-[0.95rem] leading-relaxed text-stone">
                    {service.description}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

export default function Services() {
  return (
    <>
      <Seo
        title="Services"
        description={`Wedding planning, catering and menu selection, custom floral design, balloon art, table styling, dessert tables from our own sweets vendor and event photography across Northern Virginia.`}
        path="/services"
        image="/images/work/round-table-gold.jpg"
      />

      <PageHero
        eyebrow="What we do"
        title="Services"
        lede="Full-service planning, or just the pieces you would rather not carry yourself."
        image="/images/work/stage-white-sofa.jpg"
      />

      {/* Event types overview */}
      <section className="bg-ivory py-24 lg:py-28">
        <Container size="wide">
          <SectionHeading
            eyebrow="Occasions"
            title={
              <>
                Occasions we <span className="italic text-gold-600">specialise</span> in
              </>
            }
          />
          <ul className="mt-14 grid gap-px overflow-hidden border border-sand bg-sand sm:grid-cols-2 lg:grid-cols-4">
            {eventTypes.map((type, i) => (
              <Reveal as="li" key={type.slug} delay={i * 0.07} className="bg-ivory p-9">
                <h3 className="text-2xl">{type.title}</h3>
                <p className="mt-3.5 text-sm leading-relaxed text-stone">{type.blurb}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {serviceGroups.map((group, i) => (
        <ServiceGroupBand key={group.id} group={group} flip={i % 2 === 1} />
      ))}

      {/* Sweets partner */}
      <section id="sweets" className="bg-ivory">
        <Container size="wide" className="py-24 lg:py-32">
          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <Reveal>
              <SectionHeading
                eyebrow="Our sweets partner"
                align="left"
                title={
                  <>
                    Cakes &amp; <span className="italic text-gold-600">dessert tables</span>
                  </>
                }
                lede="We have our own dedicated sweets vendor, so your cake, treats and dessert table are designed alongside everything else. Same palette, same timeline, one point of contact."
              />
              <ul className="mt-10 space-y-4 border-t border-sand pt-8 text-[0.95rem] text-bark">
                {[
                  'Custom celebration and wedding cakes',
                  'Styled dessert tables and favours',
                  'Coordinated delivery and setup on the day',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-4">
                    <span
                      className="mt-2.5 block size-1.5 shrink-0 rotate-45 bg-gold-500"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <img
                src="/images/work/cake-bouquet.jpg"
                alt="A white frosted celebration cake beside a bouquet of cream roses"
                width={1600}
                height={1066}
                loading="lazy"
                className="aspect-4/5 w-full object-cover object-[28%_50%]"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ROYA gift baskets: a short introduction that points to the full collection page. */}
      <section id="gift-baskets" className="bg-blush/35 py-24 lg:py-28">
        <Container size="wide">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <Reveal>
              <SectionHeading
                eyebrow="Gift baskets"
                align="left"
                title={
                  <>
                    {roya.name} <span className="italic text-gold-600">by Katalayya</span>
                  </>
                }
                lede={`${roya.tagline}. Our luxury gift basket line, made to order for every occasion, with the same eye for detail we bring to every event.`}
              />
              <ButtonLink to="/gift-baskets" className="mt-10">
                Explore the collections
              </ButtonLink>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="grid gap-x-10 border-t border-gold-500/30 sm:grid-cols-2">
                {giftCollections.map((collection) => (
                  <li
                    key={collection.name}
                    className="border-b border-gold-500/30 py-4"
                  >
                    <span className="font-[family-name:var(--font-display)] text-xl text-espresso">
                      {collection.name}
                    </span>
                    <span className="mt-0.5 block text-xs text-stone">{collection.occasions}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Workshops */}
      <section id="workshops" className="bg-cream py-24 lg:py-28">
        <Container size="wide">
          <SectionHeading
            eyebrow="Coming soon"
            title={
              <>
                Training &amp; <span className="italic text-gold-600">certification</span>
              </>
            }
            lede="Hands-on training in balloon art, decor and wedding and event planning, taught by the team behind our events. Dates will be announced soon."
          />
          <ul className="mt-14 grid gap-px overflow-hidden border border-sand bg-sand md:grid-cols-3">
            {workshops.map((workshop, i) => (
              <Reveal as="li" key={workshop.title} delay={i * 0.08} className="bg-ivory p-9 sm:p-10">
                <span className="inline-block border border-gold-500/50 px-3 py-1 text-[0.62rem] font-medium tracking-[0.2em] text-gold-600 uppercase">
                  Coming soon
                </span>
                <h3 className="mt-6 text-2xl">{workshop.title}</h3>
                <p className="mt-3.5 text-[0.95rem] leading-relaxed text-stone">{workshop.body}</p>
              </Reveal>
            ))}
          </ul>
          <p className="mt-10 flex items-center justify-center gap-3 text-center text-[0.95rem] text-bark">
            <span className="block size-1.5 shrink-0 rotate-45 bg-gold-500" aria-hidden="true" />
            {workshopsCertificate}
          </p>
          <div className="mt-10 text-center">
            <ButtonLink to="/contact" tone="outline">
              Join the waitlist
            </ButtonLink>
            <p className="mt-4 text-sm text-stone">
              Choose &ldquo;Workshop waitlist&rdquo; on the contact form and we will let you know first.
            </p>
          </div>
        </Container>
      </section>

      {/* Also included */}
      <section className="bg-ivory py-24 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Always included"
            title="Whichever package you choose"
          />
          <ul className="mt-14 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {[
              'Budget consultation and tracking',
              'Vendor sourcing and negotiation',
              'Venue walkthroughs and floor plans',
              'Timeline building and distribution',
              'Contract review and deadline management',
              'Day-of coordination and on-site management',
            ].map((item, i) => (
              <Reveal
                as="li"
                key={item}
                delay={i * 0.05}
                className="flex items-start gap-4 border-b border-sand pb-5 text-[0.95rem] text-bark"
              >
                <span
                  className="mt-2.5 block size-1.5 shrink-0 rotate-45 bg-gold-500"
                  aria-hidden="true"
                />
                {item}
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CallToAction
        image="/images/work/grad-balloon-arch.jpg"
        alt="A rose gold balloon arch around a congratulations grad backdrop"
      />
    </>
  )
}
