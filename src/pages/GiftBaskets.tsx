import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { ButtonLink, Container, Reveal, SectionHeading } from '../components/primitives'
import { giftCollections, roya, site, type GiftCollection } from '../data/site'

/** Photo area of a collection card: one photo, two side by side, or a soft placeholder. */
function CollectionVisual({ collection }: { collection: GiftCollection }) {
  const { images, name } = collection

  if (images.length === 0) {
    return (
      <div className="flex aspect-3/4 flex-col items-center justify-center gap-4 bg-blush/40 px-8 text-center">
        <span className="block size-2 rotate-45 bg-gold-500" aria-hidden="true" />
        <p className="font-[family-name:var(--font-display)] text-3xl text-espresso italic">
          {name}
        </p>
        <p className="eyebrow">Photos coming soon</p>
      </div>
    )
  }

  return (
    <div className={images.length > 1 ? 'grid grid-cols-2 gap-px bg-sand' : 'overflow-hidden'}>
      {images.map((image) => (
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          width={864}
          height={1152}
          loading="lazy"
          className={
            images.length > 1
              ? 'aspect-3/8 w-full object-cover'
              : 'aspect-3/4 w-full object-cover'
          }
        />
      ))}
    </div>
  )
}

export default function GiftBaskets() {
  return (
    <>
      <Seo
        title={`${roya.fullName} Gift Baskets`}
        description={`${roya.fullName}: luxury gift baskets for newborns, weddings, birthdays, graduations, holidays and more, made to order by ${site.legalName} in Ashburn, Virginia.`}
        path="/gift-baskets"
        image="/images/work/basket-christmas.jpg"
      />

      <PageHero
        eyebrow={`Luxury gift baskets by ${site.name}`}
        title={roya.fullName}
        lede={`${roya.tagline}. Gifts designed with the same eye for detail we bring to every event, each collection with its own structure, colours and presentation.`}
      />

      <section className="bg-ivory py-20 lg:py-28">
        <Container size="wide">
          <SectionHeading
            eyebrow={roya.tagline}
            title={
              <>
                The <span className="italic text-gold-600">collections</span>
              </>
            }
            lede="Every basket is made to order, so we match the colours, contents and budget to the person receiving it."
          />

          <ul className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {giftCollections.map((collection, i) => (
              <Reveal as="li" key={collection.name} delay={(i % 3) * 0.07}>
                <article className="h-full border border-sand bg-cream/40">
                  <CollectionVisual collection={collection} />
                  <div className="px-7 pt-7 pb-8">
                    <p className="eyebrow">{collection.occasions}</p>
                    <h3 className="mt-3 text-3xl">{collection.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-stone">{collection.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>

          <div className="mx-auto mt-20 max-w-2xl text-center">
            <h2 className="text-3xl sm:text-4xl">How to order</h2>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-stone">
              Send us a message with the collection or occasion, your budget and the date you
              need it. On the contact form, choose &ldquo;Gift basket order&rdquo;, or call us
              at{' '}
              <a
                href={site.phoneHref}
                className="text-bark underline underline-offset-4 hover:text-gold-600"
              >
                {site.phone}
              </a>
              .
            </p>
            <ButtonLink to="/contact" className="mt-9">
              Order a {roya.name} basket
            </ButtonLink>
            <p className="mt-10 text-xs text-stone/80">
              Baskets shown are sample designs. Every basket is made to order, so contents
              and styling will vary.
            </p>
          </div>
        </Container>
      </section>
    </>
  )
}
