import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowLeft, FaArrowRight, FaCameraRetro, FaTimes } from 'react-icons/fa'
import { ROUTES } from '../../constants/routes'
import { galleryImages } from '../../constants/galleryImages'
import TravelLinkHubSection from '../Home/sections/TravelLinkHubSection'
import { getImageUrl } from '../../utils/imageUrl'

const customerImages = galleryImages.filter((item) => item.location === 'Customer Moments')
const destinationImages = galleryImages.filter((item) => item.location !== 'Customer Moments')
const layoutPattern = ['aspect-[4/5]', 'aspect-[4/3]', 'aspect-[3/4]', 'aspect-[4/5]', 'aspect-[4/3]']

const GalleryPage = () => {
  const [activeIndex, setActiveIndex] = useState(null)

  const closeViewer = () => setActiveIndex(null)
  const showPrevious = () => setActiveIndex((index) => (index + customerImages.length - 1) % customerImages.length)
  const showNext = () => setActiveIndex((index) => (index + 1) % customerImages.length)

  useEffect(() => {
    if (activeIndex === null) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeViewer()
      if (event.key === 'ArrowLeft') showPrevious()
      if (event.key === 'ArrowRight') showNext()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeIndex])

  return (
    <main className="overflow-hidden bg-[#f8f6f1] text-[#17352f]">
      <section className="relative isolate overflow-hidden bg-[#142d28] text-white">
        <img
          src={getImageUrl(customerImages[0]?.src)}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102823] via-[#102823]/90 to-[#102823]/55" />
        <div className="absolute -right-36 -top-44 h-[34rem] w-[34rem] rounded-full border border-white/10" />
        <div className="absolute -right-16 -top-24 h-[25rem] w-[25rem] rounded-full border border-white/10" />

        <div className="section-container relative grid min-h-[610px] items-center gap-12 py-16 lg:min-h-[650px] lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#edc985]">
              <FaCameraRetro /> Stories from our travellers
            </p>
            <h1 className="mt-6 font-display text-6xl font-medium leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-[5.5rem]">
              The best part
              <span className="mt-2 block font-display italic text-[#e6c184]">is being there.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
              A few favourite moments, brought home by the people who travelled with us. Every photograph holds a little piece of the journey.
            </p>
            <a
              href="#customer-gallery"
              className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#e8c487] px-7 text-sm font-bold text-[#17352f] transition hover:bg-white"
            >
              Explore the gallery <FaArrowRight />
            </a>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
              Shared with love <span className="mx-2 text-[#e8c487]">·</span> {customerImages.length} traveller moments
            </p>
          </div>

          <div className="relative mx-auto hidden h-[430px] w-full max-w-[520px] lg:block">
            <div className="absolute left-4 top-12 h-[320px] w-[245px] rotate-[-8deg] overflow-hidden rounded-[150px_150px_12px_12px] border-[7px] border-white/90 shadow-2xl">
              <img src={getImageUrl(customerImages[6]?.src)} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="absolute right-4 top-0 h-[355px] w-[260px] rotate-[6deg] overflow-hidden rounded-[150px_150px_12px_12px] border-[7px] border-white/90 shadow-2xl">
              <img src={getImageUrl(customerImages[1]?.src)} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="absolute bottom-0 left-[38%] z-10 h-[205px] w-[170px] rotate-[4deg] overflow-hidden rounded-[110px_110px_10px_10px] border-[6px] border-white/90 shadow-2xl">
              <img src={getImageUrl(customerImages[9]?.src)} alt="" className="h-full w-full object-cover" />
            </div>
            <span className="absolute bottom-6 right-1 z-20 rounded-full border border-white/20 bg-[#142d28]/80 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#edc985] backdrop-blur">
              Collected on the road
            </span>
          </div>
        </div>
      </section>

      <section id="customer-gallery" className="mx-auto max-w-[1440px] px-4 py-16 sm:px-7 sm:py-20 lg:px-12 lg:py-24">
        <div className="mb-10 flex flex-col gap-5 border-b border-[#ddd8ce] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a46b39]">Travel, through their eyes</p>
            <h2 className="mt-3 font-display text-4xl font-medium tracking-[-0.03em] text-[#17352f] sm:text-5xl">A collection of keepsakes</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#66716c]">
            From mountain air to old-city mornings, these are the moments that stay with you long after the journey ends.
          </p>
        </div>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
          {customerImages.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View traveller photo ${index + 1} of ${customerImages.length}`}
              className="group mb-5 block w-full break-inside-avoid overflow-hidden rounded-[5px] bg-[#e9e4da] text-left shadow-[0_4px_18px_rgba(32,44,38,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(32,44,38,0.16)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a46b39]"
            >
              <div className={`relative overflow-hidden ${layoutPattern[index % layoutPattern.length]}`}>
                <img
                  src={getImageUrl(item.src)}
                  alt={item.title}
                  loading={index < 4 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
                />
                <span className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white/90 text-[#17352f] opacity-0 shadow transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <FaArrowRight className="-rotate-45" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-[#727b75]">Every trip leaves a story. Thanks for sharing yours with Bablons.</p>
      </section>

      <section aria-labelledby="destination-highlights-title" className="relative overflow-hidden bg-[#17352f] py-14 text-white sm:py-20">
        <div className="pointer-events-none absolute -right-24 -top-36 h-[28rem] w-[28rem] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-8 -top-20 h-[20rem] w-[20rem] rounded-full border border-white/[0.07]" />
        <div className="relative mx-auto mb-9 flex max-w-[1440px] flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#e8c487]">Beyond the memories</p>
            <h2 id="destination-highlights-title" className="mt-3 font-display text-4xl font-medium leading-tight tracking-[-0.025em] text-white sm:text-5xl">
              Somewhere new is <span className="italic text-[#e8c487]">calling.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
              A glimpse of the places waiting to become part of your story. Follow the view that feels like you.
            </p>
          </div>
          <Link to={ROUTES.DESTINATIONS} className="inline-flex min-h-12 w-fit items-center gap-3 rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition hover:border-[#e8c487] hover:bg-[#e8c487] hover:text-[#17352f]">
            Discover all destinations <FaArrowRight />
          </Link>
        </div>
        <div className="destination-ribbon group relative overflow-hidden py-2" aria-label="A moving strip of destination photographs">
          <div className="destination-ribbon-track flex w-max gap-3 px-3 sm:gap-4 sm:px-4">
            {[...destinationImages, ...destinationImages].map((item, index) => (
              <Link
                key={`${item.src}-${index}`}
                to={ROUTES.DESTINATIONS}
                tabIndex={index < destinationImages.length ? 0 : -1}
                aria-hidden={index >= destinationImages.length}
                className="destination-ribbon-card group/card relative h-40 w-[min(70vw,280px)] shrink-0 overflow-hidden rounded-[4px] bg-[#29483f] sm:h-56 sm:w-[360px]"
              >
                <img src={getImageUrl(item.src)} alt={index < destinationImages.length ? item.title : ''} aria-hidden={index >= destinationImages.length} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover/card:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-[#10231f]/75 via-transparent to-transparent" />
                {index < destinationImages.length && (
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left text-white sm:p-5">
                    <span className="font-display text-xl font-medium leading-tight sm:text-2xl">{item.title}</span>
                    <span className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/45 bg-white/10 text-white opacity-0 backdrop-blur transition group-hover/card:opacity-100 group-focus-visible/card:opacity-100">
                      <FaArrowRight className="-rotate-45" aria-hidden="true" />
                    </span>
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
        <p className="mx-auto mt-5 max-w-[1440px] px-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40 sm:px-8">
          Hover or focus the images to pause
        </p>
      </section>

      <section className="bg-[#eeeae1]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a46b39]">Your next story starts here</p>
            <h2 className="mt-2 font-display text-3xl font-medium text-[#17352f]">Let’s plan a journey worth remembering.</h2>
          </div>
          <Link to={ROUTES.CONTACT} className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#17352f] px-6 text-sm font-bold text-white transition hover:bg-[#a46b39]">
            Plan your trip <FaArrowRight />
          </Link>
        </div>
      </section>
      <TravelLinkHubSection />

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101915]/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Traveller photo ${activeIndex + 1} of ${customerImages.length}`}
          onClick={closeViewer}
        >
          <button type="button" onClick={closeViewer} aria-label="Close image viewer" className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-8 sm:top-8">
            <FaTimes />
          </button>
          <button type="button" onClick={(event) => { event.stopPropagation(); showPrevious() }} aria-label="Previous photo" className="absolute left-2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-8 sm:h-14 sm:w-14">
            <FaArrowLeft />
          </button>
          <img
            src={getImageUrl(customerImages[activeIndex].src)}
            alt={customerImages[activeIndex].title}
            className="max-h-[86vh] max-w-[min(78vw,1100px)] rounded-sm object-contain shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          />
          <button type="button" onClick={(event) => { event.stopPropagation(); showNext() }} aria-label="Next photo" className="absolute right-2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-8 sm:h-14 sm:w-14">
            <FaArrowRight />
          </button>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs font-semibold uppercase tracking-[0.15em] text-white/70">
            {String(activeIndex + 1).padStart(2, '0')} <span className="mx-2 text-[#e8c487]">/</span> {String(customerImages.length).padStart(2, '0')}
          </p>
        </div>
      )}
    </main>
  )
}

export default GalleryPage
