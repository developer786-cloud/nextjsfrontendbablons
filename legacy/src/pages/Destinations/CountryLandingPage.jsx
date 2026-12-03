import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FaArrowLeft, FaArrowRight, FaCalendarAlt, FaGlobeAsia, FaMapMarkerAlt, FaWallet } from 'react-icons/fa'
import { destinationService } from '../../services/destinationService'
import { ROUTES } from '../../constants/routes'
import RelatedPackages from './sections/RelatedPackages'
import RelatedBlogs from './sections/RelatedBlogs'

const imageUrl = (image) => {
  if (!image) return ''
  if (typeof image === 'string') return image
  return image.src || image.url || ''
}

const CountryLandingPage = () => {
  const { countrySlug } = useParams()
  const [country, setCountry] = useState(null)
  const [related, setRelated] = useState({ packages: [], blogs: [] })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    setLoading(true)

    destinationService.groups({ active: true })
      .then(async (data) => {
        const countries = data?.countries || data?.destinations || data?.items || []
        const matchedCountry = countries.find((item) => item.slug === countrySlug)
        if (!mounted) return
        setCountry(matchedCountry || null)

        if (!matchedCountry) return
        const firstCity = matchedCountry.cities?.[0]
        const pageSlug = firstCity?.slug || countrySlug

        try {
          const page = await destinationService.get(pageSlug, {
            countrySlug,
            cacheTtl: 60,
          })
          if (!mounted) return
          const pageData = page?.page || page
          setRelated({
            packages: pageData?.related?.packages || [],
            blogs: pageData?.related?.blogs || [],
          })
        } catch {
          if (mounted) setRelated({ packages: [], blogs: [] })
        }
      })
      .catch(() => {
        if (mounted) setCountry(null)
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [countrySlug])

  if (loading) {
    return (
      <main className="grid min-h-[65vh] place-items-center bg-ivory px-5 text-center">
        <div>
          <FaGlobeAsia className="mx-auto h-8 w-8 text-accent-500" aria-hidden="true" />
          <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.18em] text-secondary-600">Bablons Travel</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-primary-900">Preparing your country guide</h1>
        </div>
      </main>
    )
  }

  if (!country) {
    return (
      <main className="grid min-h-[65vh] place-items-center bg-ivory px-5 text-center">
        <div className="max-w-lg">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-secondary-600">Destination guide</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-primary-900">Country not found</h1>
          <p className="mt-4 leading-7 text-dark-500">This destination may be unavailable right now. Browse all active destinations to find your next trip.</p>
          <Link to={ROUTES.DESTINATIONS} className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary-900 px-6 py-3 font-bold text-white transition hover:bg-primary-800">
            <FaArrowLeft aria-hidden="true" /> All destinations
          </Link>
        </div>
      </main>
    )
  }

  const heroImage = imageUrl(country.heroImage)
  const cities = country.cities || []

  return (
    <main className="w-full overflow-hidden bg-ivory text-dark-900">
      <section className="relative isolate min-h-[28rem] overflow-hidden bg-primary-900 text-white sm:min-h-[34rem]">
        {heroImage ? <img src={heroImage} alt={country.heroImage?.alt || `${country.name} travel destination`} className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" /> : null}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-900/65 to-primary-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-transparent to-primary-900/20" />

        <div className="relative mx-auto flex min-h-[28rem] max-w-7xl flex-col justify-end px-5 pb-12 pt-28 sm:min-h-[34rem] sm:px-8 sm:pb-16 lg:px-10">
          <Link to={ROUTES.DESTINATIONS} className="mb-auto inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-primary-900/25 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/15">
            <FaArrowLeft className="h-3 w-3" aria-hidden="true" /> All destinations
          </Link>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white/90 backdrop-blur">
              <FaGlobeAsia className="text-accent-300" aria-hidden="true" /> Country travel guide
            </span>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Discover {country.name}</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">{country.tagline || `Explore ${country.name} with handpicked places, thoughtful itineraries and support from Bablons Travels & Entertainments.`}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#country-cities" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-accent-300 to-secondary-500 px-6 py-3 text-sm font-extrabold text-primary-900 shadow-lg transition hover:-translate-y-0.5">
                Explore {cities.length || ''} {cities.length === 1 ? 'city' : 'cities'} <FaArrowRight aria-hidden="true" />
              </a>
              <a href="#country-packages" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/50 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white hover:text-primary-900">
                View tour packages
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-label={`${country.name} travel information`} className="relative z-10 mx-auto -mt-1 grid max-w-7xl gap-3 px-5 py-8 sm:grid-cols-3 sm:px-8 lg:px-10">
        {[
          { icon: FaCalendarAlt, label: 'Best time to visit', value: country.travelTips?.bestTime },
          { icon: FaWallet, label: 'Local currency', value: country.travelTips?.currency },
          { icon: FaMapMarkerAlt, label: 'Places to explore', value: `${cities.length} ${cities.length === 1 ? 'city' : 'cities'} and regions` },
        ].filter((fact) => fact.value).map((fact) => {
          const Icon = fact.icon
          return (
            <div key={fact.label} className="flex items-center gap-4 rounded-2xl border border-sand-200/80 bg-white p-4 shadow-[0_12px_30px_rgba(16,39,36,0.06)] sm:p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-secondary-600"><Icon aria-hidden="true" /></span>
              <div className="min-w-0"><p className="text-xs font-semibold text-dark-500">{fact.label}</p><p className="mt-1 font-bold text-primary-900">{fact.value}</p></div>
            </div>
          )
        })}
      </section>

      <section id="country-cities" className="scroll-mt-28 px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-secondary-600">Explore the region</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-primary-900 sm:text-4xl">Places to discover in {country.name}</h2>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-dark-700 shadow-sm ring-1 ring-sand-200">
              <FaMapMarkerAlt className="text-secondary-600" aria-hidden="true" /> {cities.length} {cities.length === 1 ? 'destination' : 'destinations'}
            </span>
          </div>

          {cities.length ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {cities.map((city) => {
                const cityImage = imageUrl(city.image || city.heroImage)
                return (
                  <Link key={city.slug} to={`${ROUTES.DESTINATIONS}/${country.slug}/${city.slug}`} className="group overflow-hidden rounded-3xl border border-sand-200/80 bg-white shadow-[0_14px_36px_rgba(16,39,36,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_56px_rgba(16,39,36,0.16)]">
                    <div className="relative aspect-[4/3] overflow-hidden bg-primary-100">
                      {cityImage ? <img src={cityImage} alt={city.image?.alt || `${city.name}, ${country.name}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" /> : <div className="h-full w-full bg-gradient-to-br from-primary-700 to-primary-900" />}
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-primary-900 shadow backdrop-blur"><FaMapMarkerAlt className="text-secondary-600" aria-hidden="true" />{country.name}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3 p-5">
                      <div>
                        <h3 className="font-display text-xl font-bold text-primary-900">{city.name}</h3>
                        <p className="mt-1 text-sm text-dark-500">Explore local highlights and travel ideas</p>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-50 text-secondary-700 transition group-hover:bg-secondary-500 group-hover:text-white"><FaArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                    </div>
                  </Link>
                )
              })}
            </div>
          ) : (
            <p className="mt-8 rounded-2xl border border-sand-200 bg-white p-6 text-dark-600">City guides for {country.name} are being prepared. Contact our travel team for help planning your visit.</p>
          )}
        </div>
      </section>

      <div id="country-packages" className="scroll-mt-28">
        <RelatedPackages cityName={country.name} relatedPackages={related.packages} id="country-packages-list" />
      </div>
      <RelatedBlogs cityName={country.name} initialBlogs={related.blogs} id="country-blogs" />
    </main>
  )
}

export default CountryLandingPage
