import { Link } from 'react-router-dom'
import { FaArrowRight, FaCameraRetro, FaImages, FaMapMarkerAlt, FaRegImages } from 'react-icons/fa'
import { ROUTES } from '../../../constants/routes'
import { galleryImages } from '../../../constants/galleryImages'
import { getImageUrl } from '../../../utils/imageUrl'

const GallerySlide = ({ item }) => (
  <Link
    to={ROUTES.GALLERY}
    className="gallery-slider-card group relative aspect-[4/3] overflow-hidden rounded-2xl bg-dark-900 shadow-[0_22px_55px_rgba(16,39,36,0.12)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_75px_rgba(16,39,36,0.18)]"
  >
    <img
      src={getImageUrl(item.src)}
      alt={item.title}
      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      loading="lazy"
    />
    {item.location !== 'Customer Moments' && (
      <div className="absolute inset-0 bg-gradient-to-t from-dark-900/86 via-dark-900/18 to-transparent" />
    )}
    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
      {item.location === 'Customer Moments' ? (
        <span className="inline-flex rounded-full border border-white/45 bg-dark-900/35 px-3 py-2 text-xs font-extrabold uppercase tracking-[0.1em] text-white shadow-sm backdrop-blur-sm">
          Happy customer moments
        </span>
      ) : (
        <>
          <p className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.08em] text-accent-300">
            <FaMapMarkerAlt className="h-3.5 w-3.5" />
            {item.location}
          </p>
          <h3 className="font-display text-2xl font-bold leading-tight">{item.title}</h3>
        </>
      )}
    </div>
  </Link>
)

const TravelGallery = () => {
  const destinationMoments = galleryImages.filter((item) => item.location !== 'Customer Moments')
  const featuredDestination = destinationMoments[0]
  const supportingDestinations = [destinationMoments[4], destinationMoments[10]].filter(Boolean)
  const firstRow = galleryImages.slice(0, 10)
  const secondRow = galleryImages.slice(10)
  const rows = [
    { items: firstRow, direction: 'normal', duration: '44s' },
    { items: secondRow, direction: 'reverse', duration: '48s' },
  ]

  return (
    <section className="section-shell overflow-hidden bg-white">
      <div className="mx-auto w-full max-w-[1680px] px-3 sm:px-5 lg:px-7 2xl:px-8">
        <div className="section-header grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="section-eyebrow">
              <FaCameraRetro className="text-secondary-600" />
              From the road
            </p>
            <h2 className="mt-3 max-w-3xl section-heading">Gallery moments from our journeys</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-dark-500">
              A rich collection of real destination frames, curated for inspiration before your next trip.
            </p>
          </div>

          <Link
            to={ROUTES.GALLERY}
            className="inline-flex h-12 items-center justify-center gap-3 rounded-full border border-dark-800 bg-white px-6 text-sm font-extrabold uppercase tracking-[0.04em] text-dark-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-dark-900 hover:text-white"
          >
            View Gallery
            <FaArrowRight />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(340px,0.48fr)_minmax(0,1fr)] lg:items-stretch">
          <div className="relative overflow-hidden rounded-2xl border border-sand-200 bg-[#FFFCF7] p-3 shadow-[0_20px_60px_rgba(16,39,36,0.08)]">
            <Link
              to={ROUTES.DESTINATIONS}
              aria-label="Explore destinations with Bablons Travel"
              className="group relative block h-[390px] overflow-hidden rounded-xl bg-[#17352f] sm:h-[480px] lg:h-full lg:min-h-[430px]"
            >
              <img
                src={getImageUrl(featuredDestination?.src)}
                alt={featuredDestination?.title || 'Destination inspiration from Bablons Travel'}
                loading="eager"
                className="absolute inset-0 h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.035]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d211c]/90 via-[#0d211c]/15 to-[#0d211c]/20" />

              <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#17352f]/45 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-sm backdrop-blur-md sm:left-5 sm:top-5 sm:px-4 sm:text-xs">
                <FaImages aria-hidden="true" /> Destination inspiration
              </span>

              {supportingDestinations.map((item, index) => (
                <div
                  key={item.src}
                  className={`absolute right-4 w-[34%] overflow-hidden rounded-lg border-[3px] border-white shadow-[0_14px_36px_rgba(0,0,0,0.28)] transition duration-500 group-hover:-translate-x-1 sm:right-5 sm:border-4 ${index === 0 ? 'top-[24%] rotate-[5deg]' : 'top-[49%] -rotate-[5deg]'}`}
                >
                  <img src={getImageUrl(item.src)} alt={item.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </div>
              ))}

              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white sm:inset-x-5 sm:bottom-5">
                <div className="max-w-[68%]">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#f1cf91]">Curated escapes</p>
                  <h3 className="mt-2 font-display text-4xl font-semibold leading-[1.02] sm:text-5xl">Find your next escape.</h3>
                  <p className="mt-2 text-xs leading-5 text-white/75 sm:text-sm">A few places to start dreaming.</p>
                </div>
                <span className="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/10 text-white backdrop-blur transition group-hover:bg-white group-hover:text-[#17352f] sm:h-12 sm:w-12">
                  <FaArrowRight aria-hidden="true" />
                </span>
              </div>
            </Link>
            <div className="mt-4 flex items-center justify-between gap-4 px-2 pb-1">
              <div>
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-secondary-600">
                  <FaImages className="h-4 w-4" />
                  Destination collection
                </p>
                <p className="mt-1 text-sm font-semibold text-dark-500">{destinationMoments.length} places to inspire your next trip</p>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-900 text-white">
                <FaRegImages className="h-4 w-4" />
              </span>
            </div>
          </div>

          <div className="min-w-0 space-y-4">
            {rows.map((row, rowIndex) => (
              <div key={rowIndex} className="gallery-slider-row overflow-hidden">
                <div
                  className="gallery-slider-track flex gap-4"
                  style={{
                    animationDirection: row.direction,
                    animationDuration: row.duration,
                  }}
                >
                  {[...row.items, ...row.items].map((item, index) => (
                    <GallerySlide key={`${item.src}-${index}`} item={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TravelGallery
