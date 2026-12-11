import { useRef } from 'react'
import { FaArrowLeft, FaArrowRight, FaMapMarkerAlt, FaStar } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../../constants/routes'
import { galleryImages } from '../../../constants/galleryImages'
import { getImageUrl } from '../../../utils/imageUrl'

const customerPhotos = galleryImages.filter((item) => item.location === 'Customer Moments')

const testimonials = [
  {
    title: 'Excellent international travel services',
    category: 'International holiday',
    destination: 'International trips',
    content: 'Personalized itineraries, hotel selections, sightseeing and transportation planning make international holidays from India easier to plan around each traveler’s needs.',
  },
  {
    title: 'A memorable Dubai holiday',
    category: 'Holiday package',
    
    content: 'Plan a Dubai getaway around iconic attractions, desert safaris, comfortable hotels and sightseeing, with an itinerary suited to families, couples or independent travelers.',
  },
  {
    title: 'Discover the beauty of Uzbekistan',
    category: 'Cultural journey',
    destination: 'Uzbekistan',
    content: 'Explore Tashkent and Samarkand through a thoughtfully planned tour that brings together historic landmarks, cultural experiences and comfortable travel arrangements.',
  },
  {
    title: 'A beautiful Georgia experience',
    category: 'Scenic holiday',
    destination: 'Georgia',
    content: 'Mountain scenery, cultural experiences, sightseeing and comfortable accommodation come together in a Georgia holiday planned around your travel preferences.',
  },
  {
    title: 'An amazing Thailand holiday',
    category: 'Island & city escape',
    destination: 'Thailand',
    content: 'Bring beaches, vibrant city experiences, sightseeing and time to relax together with a Thailand itinerary tailored to your interests and budget.',
  },
  {
    title: 'Romantic honeymoon planning',
    category: 'Couple getaway',
    destination: 'International destinations',
    content: 'Create a romantic international getaway with destination ideas, memorable experiences and comfortable stays selected to suit you as a couple.',
  },
  {
    title: 'International travel, made personal',
    category: 'Custom itinerary',
    destination: 'Made for your plans',
    content: 'Flexible international tour packages can be shaped around travel dates, personal interests and budget, offering an alternative to a one-size-fits-all itinerary.',
  },
  {
    title: 'A wonderful family holiday',
    category: 'Family tour',
    destination: 'International destinations',
    content: 'Thoughtful itineraries, accommodation options and sightseeing help families plan an international holiday everyone can enjoy together.',
  },
  {
    title: 'Helpful travel assistance',
    category: 'Personalized guidance',
    destination: 'From India to the world',
    content: 'Destination information, personal guidance and coordinated arrangements make international trip planning more straightforward, especially for first-time travelers.',
  },
  {
    title: 'Premium travel with a personal touch',
    category: 'Luxury holiday',
    destination: 'Tailored experiences',
    content: 'Premium accommodation, comfortable transportation and carefully selected experiences shape a luxury holiday around the way you want to travel.',
  },
]

const GoogleMark = ({ compact = false }) => (
  <span className={`inline-flex items-center gap-1.5 ${compact ? 'text-[10px]' : 'text-sm'} font-semibold text-[#33433e]`}>
    <FcGoogle className={compact ? 'h-4 w-4' : 'h-6 w-6'} aria-hidden="true" />
    {!compact && 'Google Reviews'}
    {compact && 'Google'}
  </span>
)

const StarRating = ({ aggregate = false }) => (
  <span className={`inline-flex items-center gap-0.5 text-[#e6a700] ${aggregate ? 'text-lg' : 'text-xs'}`} role="img" aria-label={aggregate ? 'Google rating 4.9 out of 5 stars' : '5 stars'}>
    {Array.from({ length: 5 }).map((_, index) => <FaStar key={index} aria-hidden="true" />)}
  </span>
)

const TestimonialsSection = () => {
  const trackRef = useRef(null)
  const scrollTrack = (direction) => {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: direction * Math.max(track.clientWidth * 0.82, 320), behavior: 'smooth' })
  }

  return (
    <section aria-labelledby="traveler-stories-title" className="relative overflow-hidden bg-[#f5f7f3] py-16 text-[#17352f] sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-48 bottom-[-14rem] h-[30rem] w-[50rem] rounded-[50%] bg-[#e5eee8]/80 blur-2xl" />
      <div className="section-container relative">
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#a46b39]">
            <FaMapMarkerAlt aria-hidden="true" /> Stories from our travelers
          </p>
          <h2 id="traveler-stories-title" className="mt-4 font-display text-4xl font-medium leading-tight tracking-[-0.03em] text-[#12392d] sm:text-5xl lg:text-6xl">
            Real journeys. Unforgettable memories.
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-[#5e6c66] sm:text-lg">
            Explore travel experiences and personalized international holidays with Bablons Travel &amp; Entertainment.
          </p>

          <a
            href="https://www.google.com/search?q=Bablons+Travel+%26+Entertainment+reviews"
            target="_blank"
            rel="noreferrer"
            className="mx-auto mt-7 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border border-[#dce3dd] bg-white px-5 py-3 shadow-[0_8px_26px_rgba(28,52,42,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(28,52,42,0.12)] sm:px-7"
            aria-label="See Bablons Travel reviews on Google"
          >
            <GoogleMark />
            <span className="hidden h-6 w-px bg-[#e2e6e2] sm:block" aria-hidden="true" />
            <span className="text-lg font-bold text-[#12392d]">4.9<span className="ml-1 text-sm font-medium text-[#68766f]">/ 5</span></span>
            <StarRating aggregate />
            <span className="text-xs text-[#68766f]">746+ traveler reviews</span>
          </a>
        </div>

        <div className="relative mt-10 sm:mt-12">
          <div
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pb-5 [scrollbar-width:thin] [scrollbar-color:#b8c8bf_transparent] sm:gap-5"
            role="region"
            aria-label="Traveler review cards"
            tabIndex={0}
          >
            {testimonials.map((testimonial, index) => {
              const photo = customerPhotos[index]
              return (
                <article key={testimonial.title} className="w-[min(86vw,390px)] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#e4e9e3] bg-white shadow-[0_12px_38px_rgba(27,47,38,0.09)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(27,47,38,0.14)] sm:w-[min(46vw,410px)] xl:w-[calc((100%-2.5rem)/3)]">
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#e3e9e5]">
                    <img
                      src={getImageUrl(photo?.src)}
                      alt={photo?.title || 'Traveler memory from a Bablons trip'}
                      loading={index < 3 ? 'eager' : 'lazy'}
                      className="h-full w-full object-cover transition duration-700 hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#fff9e9]/95 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.08em] text-[#70490f] shadow-sm sm:text-xs">
                      <FaMapMarkerAlt aria-hidden="true" /> {testimonial.destination}
                    </span>
                  </div>
                  <div className="flex min-h-[275px] flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <StarRating />
                      <GoogleMark compact />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-[#153a30]">{testimonial.title}</h3>
                    <blockquote className="mt-3 flex-1 text-sm leading-6 text-[#53635c]">&ldquo;{testimonial.content}&rdquo;</blockquote>
                    <div className="mt-5 flex items-center justify-between border-t border-[#e9ece8] pt-4">
                      <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#829087]">{testimonial.category}</span>
                      <span className="text-xs font-semibold text-[#738179]">{String(index + 1).padStart(2, '0')} / 10</span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="mt-2 flex items-center justify-between gap-4">
            <p className="text-xs text-[#78857e]">Swipe or scroll to explore all 10 travel stories.</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => scrollTrack(-1)} aria-label="Show previous traveler reviews" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d7e0d9] bg-white text-[#17352f] shadow-sm transition hover:border-[#17352f] hover:bg-[#17352f] hover:text-white">
                <FaArrowLeft aria-hidden="true" />
              </button>
              <button type="button" onClick={() => scrollTrack(1)} aria-label="Show more traveler reviews" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d7e0d9] bg-white text-[#17352f] shadow-sm transition hover:border-[#17352f] hover:bg-[#17352f] hover:text-white">
                <FaArrowRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-9 text-center">
          <Link to={ROUTES.CONTACT} className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#0f4735] px-7 text-sm font-bold text-white shadow-[0_12px_30px_rgba(15,71,53,0.2)] transition hover:bg-[#a46b39]">
            Plan your journey <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
