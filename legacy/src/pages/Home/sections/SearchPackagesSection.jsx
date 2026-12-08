import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaArrowRight, FaSearch } from 'react-icons/fa'
import { ROUTES } from '../../../constants/routes'

const destinationHints = ['Uzbekistan', 'Georgia', 'Almaty', 'Thailand', 'Vietnam', 'Dubai']

const SearchPackagesSection = ({ className = '', trustItems = [] }) => {
  const navigate = useNavigate()
  const [destination, setDestination] = useState('')
  const [hintIndex, setHintIndex] = useState(0)
  useEffect(() => {
    const hintTimer = window.setInterval(() => {
      setHintIndex((currentIndex) => (currentIndex + 1) % destinationHints.length)
    }, 2600)

    return () => window.clearInterval(hintTimer)
  }, [])

  const handleSearch = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    const trimmedDestination = destination.trim()
    if (trimmedDestination) params.set('destination', trimmedDestination)
    const queryString = params.toString()
    navigate(queryString ? `${ROUTES.PACKAGES}?${queryString}` : ROUTES.PACKAGES)
  }

  return (
    <section className={`home-hero-search-wrap relative z-30 -mt-4 px-4 pb-8 sm:-mt-6 sm:px-6 sm:pb-10 lg:px-8 ${className}`}>
      <div className="home-hero-search-row mx-auto flex w-full max-w-[58rem] flex-col items-stretch gap-3 sm:translate-x-3 sm:flex-row sm:items-center sm:gap-4">
        <form onSubmit={handleSearch} className="home-hero-destination-form flex h-[3.5rem] min-w-0 flex-1 items-center rounded-full bg-white p-1.5 pl-5 shadow-[0_16px_48px_rgba(5,25,55,0.28)] ring-1 ring-white/70 sm:h-[3.75rem] sm:pl-5">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Search destinations</span>
            <input
              type="search"
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              className="relative z-10 w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400 sm:text-[0.95rem]"
            />
            {!destination && (
              <span key={hintIndex} aria-hidden="true" className="home-hero-search-hint pointer-events-none absolute inset-y-0 left-0 flex items-center whitespace-nowrap text-sm font-semibold text-slate-400 sm:text-[0.95rem]">
                Search “{destinationHints[hintIndex]}”
              </span>
            )}
          </label>
          <button
            type="submit"
            aria-label="Search destinations"
            className="home-hero-search-submit inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1551ad] text-white shadow-md transition hover:bg-[#103f8a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1551ad] sm:h-12 sm:w-12"
          >
            <FaSearch aria-hidden="true" />
          </button>
        </form>
        <Link
          to={ROUTES.CONTACT}
          className="inline-flex h-[3.5rem] shrink-0 items-center justify-center gap-2.5 rounded-full border border-white/80 bg-accent-300 px-6 text-sm font-extrabold text-primary-900 shadow-[0_14px_34px_rgba(5,25,55,0.22)] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-[3.75rem] sm:px-7"
        >
          Request a Quote
          <FaArrowRight className="text-xs" aria-hidden="true" />
        </Link>
      </div>

      {trustItems.length > 0 && (
        <div className="home-search-trust-strip home-hero-trust-strip mx-auto mt-5 grid max-w-[76rem] grid-cols-2 overflow-hidden rounded-2xl bg-primary-900/45 text-white shadow-[0_18px_50px_rgba(16,39,36,0.16)] backdrop-blur-md sm:grid-cols-3 lg:grid-cols-5">
          {trustItems.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="group flex min-h-[5.7rem] flex-col items-center justify-center px-3 py-3 text-center text-white transition-colors hover:bg-white/[0.06] sm:min-h-[6rem]">
                <Icon className="mb-2 h-5 w-5 text-accent-300 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
                <strong className="text-[0.8rem] font-bold leading-tight tracking-wide">{item.title}</strong>
                <span className="mt-1 text-[0.7rem] font-medium text-white/65">{item.label}</span>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default SearchPackagesSection
