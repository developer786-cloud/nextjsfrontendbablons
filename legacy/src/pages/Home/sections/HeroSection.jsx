import { Link } from 'react-router-dom'
import {
  FaArrowRight,
  FaCalendarAlt,
  FaHeadset,
  FaHotel,
  FaPassport,
  FaPlane,
  FaShieldAlt,
  FaStar,
  FaTags,
} from 'react-icons/fa'

import { ROUTES } from '../../../constants/routes'
import SearchPackagesSection from './SearchPackagesSection'

const trustItems = [
  { icon: FaShieldAlt, title: 'IATA', label: 'Certified' },
  { icon: FaPassport, title: 'Visa', label: 'Assistance' },
  { icon: FaHotel, title: 'Handpicked', label: 'Hotels' },
  { icon: FaHeadset, title: '24/7', label: 'Support' },
  { icon: FaTags, title: 'Best Price', label: 'Guarantee' },
]

const heroBackgroundVideo = 'https://res.cloudinary.com/docgnkjn9/video/upload/q_auto:eco,vc_h264,ac_aac,f_mp4/v1796204855/WebSite_Background_vx6jrt.mp4'

const HeroSection = () => {
  return (
    <section className="home-hero relative isolate min-h-[46rem] overflow-hidden bg-primary-900 text-white sm:min-h-[50rem]">
      <div className="home-hero-media absolute inset-0 overflow-hidden" aria-hidden="true">
        <video
          className="home-hero-bg-image h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          tabIndex={-1}
          preload="metadata"
        >
          <source src={heroBackgroundVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,39,36,0.22)_0%,rgba(16,39,36,0.12)_38%,rgba(16,39,36,0.52)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,39,36,0)_0%,rgba(16,39,36,0.12)_78%)]" />
      </div>

      <div className="home-hero-inner home-hero-no-card relative z-10 mx-auto grid justify-items-center px-4 pb-8 pt-28 text-center sm:px-8 sm:pb-10 sm:pt-36 lg:px-12">
        <div className="home-hero-copy flex max-w-5xl flex-col items-center">
          <div className="home-hero-badge mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/45 bg-primary-900/25 px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-black/10 backdrop-blur-md sm:mb-7 sm:text-sm">
            <FaPlane className="text-accent-300" aria-hidden="true" />
            <span>International holidays from India</span>
          </div>

          <h1 className="home-hero-title max-w-full font-display text-[clamp(2.3rem,9.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.04em] drop-shadow-[0_3px_20px_rgba(0,0,0,0.42)] sm:text-[clamp(3rem,8vw,6rem)] sm:leading-[0.98] sm:tracking-[-0.045em]">
            <span className="home-hero-title-line block">Creating Memories</span>
            <span className="home-hero-title-accent mt-1 block text-accent-300"><span>Across Borders</span> <span aria-hidden="true" className="inline-block align-[0.02em] text-[0.72em]" style={{ background: "none", WebkitTextFillColor: "initial" }}>&#x1F30D;</span></span>
          </h1>

          <p className="home-hero-text mt-5 max-w-2xl text-[0.95rem] leading-6 text-white/90 sm:mt-7 sm:text-lg sm:leading-8">
            Explore expertly curated international holidays, exclusive stays and seamless travel assistance for journeys worth remembering.
          </p>

          <div className="home-hero-actions mt-7 flex w-full flex-col justify-center gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:gap-4">
            <Link
              to={ROUTES.PACKAGES}
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-accent-300 to-secondary-500 px-8 py-4 text-sm font-extrabold text-primary-900 shadow-[0_16px_36px_rgba(217,111,58,0.3)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-9"
            >
              Explore Packages
              <FaArrowRight aria-hidden="true" />
            </Link>
            <Link
              to={ROUTES.CONTACT}
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/65 bg-primary-900/25 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-primary-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-8"
            >
              Get Free Travel Plan
              <FaCalendarAlt aria-hidden="true" />
            </Link>
          </div>

          <div className="home-hero-rating mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-sm font-medium text-white/90">
            <span className="flex gap-1 text-accent-300" role="img" aria-label="Rated 4.9 out of 5 stars">
              {[1, 2, 3, 4, 5].map((star) => <FaStar key={star} aria-hidden="true" />)}
            </span>
            <span><strong className="text-white">4.9/5</strong> Rated by 5,000+ Happy Travelers</span>
          </div>
        </div>
      </div>

      <SearchPackagesSection className="home-hero-search" trustItems={trustItems} />
    </section>
  )
}

export default HeroSection
