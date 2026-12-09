import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { ButtonLink, Container, Reveal, SectionHeading } from '../components/primitives'
import { cx } from '../lib/cx'
import {
  basketTiers,
  giftCollections,
  roya,
  site,
  type BasketTier,
  type GiftCollection,
} from '../data/site'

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
              : cx('aspect-3/4 w-full bg-cream object-contain', image.inset && 'p-6 sm:p-8')
          }
        />
      ))}
    </div>
  )
}

/** One size in the Celebration Collection: name, price and what is inside. */
function TierCard({ tier }: { tier: BasketTier }) {
  return (
    <article
      className={cx(
        'relative flex h-full flex-col border px-7 pt-8 pb-8',
        tier.featured ? 'border-gold-500 bg-ivory' : 'border-sand bg-cream/40',
      )}
    >
      {tier.featured && (
        <p className="eyebrow absolute -top-3 left-7 bg-gold-600 px-3 py-1 text-[0.6rem] text-ivory">
          Signature
        </p>
      )}
      <h3 className="text-3xl">{tier.name}</h3>
      <p className="mt-2 font-[family-name:var(--font-display)] text-4xl text-gold-600">
        {tier.price}
      </p>
      <p className="mt-4 text-sm leading-relaxed text-stone">{tier.summary}</p>
      <ul className="mt-6 space-y-2.5 border-t border-sand pt-6 text-sm text-bark">
        {tier.includes.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-[0.45rem] block size-1.5 shrink-0 rotate-45 bg-gold-500" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </article>
  )
}

/** Sizes and prices, beside the signature basket photo. */
function PriceTiers() {
  return (
    <div className="mt-28 lg:mt-36">
      <SectionHeading
        eyebrow="Sizes & pricing"
        title={
          <>
            The <span className="italic text-gold-600">Celebration</span> Collection
          </>
        }
        lede="Four sizes, from a sweet surprise to a grand gesture. Pick the one that fits, and we style it for the occasion."
      />

      <div className="mt-16 grid items-start gap-10 lg:grid-cols-[0.85fr_1.4fr] lg:gap-14">
        <Reveal className="lg:sticky lg:top-32">
          <figure>
            <img
              src="/images/work/basket-valentines-roya.jpg"
              alt="The Celebrate Deluxe basket in Valentine's styling: red roses and pink orchids, a personalized balloon, a teddy bear, a candle and jewelry"
              width={897}
              height={1152}
              loading="lazy"
              className="aspect-3/4 w-full object-cover"
            />
            <figcaption className="mt-4 text-sm text-stone">
              <span className="font-[family-name:var(--font-display)] text-lg text-espresso italic">
                The Romantic Celebration
              </span>
              : our Celebrate Deluxe basket in Valentine&rsquo;s styling.
            </figcaption>
          </figure>
        </Reveal>

        <ul className="grid gap-7 sm:grid-cols-2">
          {basketTiers.map((tier, i) => (
            <Reveal as="li" key={tier.name} delay={(i % 2) * 0.07}>
              <TierCard tier={tier} />
            </Reveal>
          ))}
        </ul>
      </div>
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

          <PriceTiers />

          <div className="mx-auto mt-28 max-w-2xl text-center lg:mt-36">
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
