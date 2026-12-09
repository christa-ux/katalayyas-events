import { Seo } from '../components/Seo'
import { ButtonLink, Container } from '../components/primitives'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found"
        description="That page does not exist."
        path="/404"
        noindex
      />

      <section className="flex min-h-[100svh] items-center bg-cream pt-24">
        <Container className="text-center">
          <p className="eyebrow">Error 404</p>
          <h1 className="mt-6 text-6xl sm:text-7xl">
            This page has
            <span className="block italic text-gold-600">slipped away</span>
          </h1>
          <p className="mx-auto mt-7 max-w-md text-stone">
            The link may be out of date. Let&rsquo;s get you back to something beautiful.
          </p>
          <div className="mt-11 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/">Back home</ButtonLink>
            <ButtonLink to="/contact" tone="outline">
              Contact us
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}
