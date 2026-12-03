import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaArrowRight, FaCalendarAlt, FaChevronDown, FaHeadset, FaMapMarkerAlt, FaSearch, FaShieldAlt, FaUserFriends, FaWallet } from 'react-icons/fa'
import { ROUTES } from '../../../constants/routes'

const SearchPackagesSection = ({ className = '', trustItems = [] }) => {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useState({ destination: '', month: '', budget: '', travelers: '2' })

  const handleSearch = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()

    Object.entries(searchParams).forEach(([key, value]) => {
      const trimmedValue = value.trim()
      if (trimmedValue) params.set(key, trimmedValue)
    })

    const queryString = params.toString()
    navigate(queryString ? `${ROUTES.PACKAGES}?${queryString}` : ROUTES.PACKAGES)
  }

  return (
    <section className={`relative z-30 -mt-20 px-3 pb-8 sm:-mt-24 sm:px-6 sm:pb-12 lg:-mt-28 lg:px-8 lg:pb-16 ${className}`}>
      <div className="home-search-panel mx-auto max-w-[88rem] overflow-hidden rounded-3xl border border-white bg-white shadow-[0_24px_60px_rgba(16,39,36,0.22)] ring-1 ring-black/[0.03] sm:rounded-[1.75rem] sm:shadow-[0_32px_90px_rgba(5,25,55,0.3)]">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-[linear-gradient(110deg,#fff_0%,#fffdf7_100%)] px-4 py-3.5 sm:gap-5 sm:px-8 sm:py-4">
          <div className="flex items-center gap-3">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-300 text-sm text-dark-950 shadow-[0_7px_18px_rgba(245,158,11,0.28)]">
              <FaSearch aria-hidden="true" />
            </span>
            <div>
              <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-accent-700">Your journey, your way</p>
              <p className="mt-0.5 text-base font-bold tracking-tight text-dark-900 sm:text-lg">Where would you like to go?</p>
            </div>
          </div>
          <span className="hidden items-center gap-2 rounded-full border border-accent-200 bg-accent-50 px-4 py-2 text-xs font-bold text-accent-800 sm:inline-flex"><FaShieldAlt aria-hidden="true" />Personalised in minutes</span>
        </div>
        <form onSubmit={handleSearch} className="grid gap-0 border-b border-slate-100 lg:grid-cols-[1.2fr_1fr_1fr_1fr_auto] lg:px-3 lg:py-3">
          <label className="group flex min-h-[5.5rem] items-center gap-3 border-b border-slate-100 px-4 py-3 transition-colors hover:bg-accent-50/50 focus-within:bg-accent-50/60 sm:min-h-[6rem] sm:px-7 sm:py-4 lg:rounded-2xl lg:border-b-0 lg:border-r lg:border-slate-100 lg:px-5 lg:py-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent-600 ring-1 ring-accent-100 transition group-focus-within:bg-accent-300 group-focus-within:text-dark-950 group-focus-within:ring-accent-300">
              <FaMapMarkerAlt className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-bold text-slate-500">Destination</span>
              <input
                type="text"
                placeholder="Any Destination"
                value={searchParams.destination}
                onChange={(event) => setSearchParams({ ...searchParams, destination: event.target.value })}
                className="mt-1 w-full bg-transparent text-[0.95rem] font-semibold text-slate-900 outline-none placeholder:text-slate-500"
              />
            </span>
            <span className="sr-only">Enter a destination</span>
          </label>

          <label className="group flex min-h-[5.5rem] items-center gap-3 border-b border-slate-100 px-4 py-3 transition-colors hover:bg-accent-50/50 focus-within:bg-accent-50/60 sm:min-h-[6rem] sm:px-7 sm:py-4 lg:rounded-2xl lg:border-b-0 lg:border-r lg:border-slate-100 lg:px-5 lg:py-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent-600 ring-1 ring-accent-100 transition group-focus-within:bg-accent-300 group-focus-within:text-dark-950 group-focus-within:ring-accent-300">
              <FaCalendarAlt className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-bold text-slate-500">Travel month</span>
              <select
                value={searchParams.month}
                onChange={(event) => setSearchParams({ ...searchParams, month: event.target.value })}
                className="mt-1 w-full appearance-none bg-transparent text-[0.95rem] font-semibold text-slate-900 outline-none"
              >
                <option value="">Any Month</option>
                <option value="january">January</option>
                <option value="february">February</option>
                <option value="march">March</option>
                <option value="april">April</option>
                <option value="may">May</option>
                <option value="june">June</option>
                <option value="july">July</option>
                <option value="august">August</option>
                <option value="september">September</option>
                <option value="october">October</option>
                <option value="november">November</option>
                <option value="december">December</option>
              </select>
            </span>
            <FaChevronDown className="h-3 w-3 shrink-0 text-dark-500 transition group-focus-within:rotate-180" />
          </label>

          <label className="group flex min-h-[5.5rem] items-center gap-3 border-b border-slate-100 px-4 py-3 transition-colors hover:bg-accent-50/50 focus-within:bg-accent-50/60 sm:min-h-[6rem] sm:px-7 sm:py-4 lg:rounded-2xl lg:border-b-0 lg:border-r lg:border-slate-100 lg:px-5 lg:py-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent-600 ring-1 ring-accent-100 transition group-focus-within:bg-accent-300 group-focus-within:text-dark-950 group-focus-within:ring-accent-300">
              <FaWallet className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-bold text-slate-500">Your budget</span>
              <select
                value={searchParams.budget}
                onChange={(event) => setSearchParams({ ...searchParams, budget: event.target.value })}
                className="mt-1 w-full appearance-none bg-transparent text-[0.95rem] font-semibold text-slate-900 outline-none"
              >
                <option value="">Any Budget</option>

                <option value="20000-50000">&#8377;20,000 &ndash; &#8377;50,000</option>
                <option value="50000-80000">&#8377;50,000 &ndash; &#8377;80,000</option>
                <option value="80000-120000">&#8377;80,000 &ndash; &#8377;1,20,000</option>
                <option value="120000+">&#8377;1,20,000+</option>
              </select>
            </span>
            <FaChevronDown className="h-3 w-3 shrink-0 text-dark-500 transition group-focus-within:rotate-180" />
          </label>

          <label className="group flex min-h-[5.5rem] items-center gap-3 border-b border-slate-100 px-4 py-3 transition-colors hover:bg-accent-50/50 focus-within:bg-accent-50/60 sm:min-h-[6rem] sm:px-7 sm:py-4 lg:rounded-2xl lg:border-b-0 lg:border-r lg:border-slate-100 lg:px-5 lg:py-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent-600 ring-1 ring-accent-100 transition group-focus-within:bg-accent-300 group-focus-within:text-dark-950 group-focus-within:ring-accent-300">
              <FaUserFriends className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-bold text-slate-500">Travelers</span>
              <select
                value={searchParams.travelers}
                onChange={(event) => setSearchParams({ ...searchParams, travelers: event.target.value })}
                className="mt-1 w-full appearance-none bg-transparent text-[0.95rem] font-semibold text-slate-900 outline-none"
              >
                <option value="1">1 Traveler</option>
                <option value="2">2 Travelers</option>
                <option value="3">3 Travelers</option>
                <option value="4">4 Travelers</option>
                <option value="5+">5+ Travelers</option>
                
              </select>
            </span>
            <FaChevronDown className="h-3 w-3 shrink-0 text-dark-500 transition group-focus-within:rotate-180" />
          </label>

          <div className="relative flex min-h-[5.5rem] items-center overflow-hidden bg-white px-4 py-3 sm:min-h-[6rem] sm:px-7 sm:py-4 lg:rounded-2xl">
            <span aria-hidden="true" className="absolute -right-10 -top-10 h-28 w-28 rounded-full border-[18px] border-accent-300/20" />
            <button
              type="submit"
              className="group relative inline-flex h-[3.75rem] w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-accent-300 to-secondary-500 px-8 text-sm font-extrabold text-primary-900 shadow-[0_14px_32px_rgba(217,111,58,0.3)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_20px_38px_rgba(217,111,58,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-900 lg:min-w-[12.5rem]"
            >
              <FaSearch />
              Find My Trip
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </form>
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
