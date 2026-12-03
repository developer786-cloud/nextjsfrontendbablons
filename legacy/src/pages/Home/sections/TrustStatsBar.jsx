import { FaCalendarAlt, FaGlobeAsia, FaHeadset, FaThumbsUp, FaUsers } from 'react-icons/fa'

const stats = [
  { icon: FaUsers, value: '1000+', label: 'Happy Travellers' },
  { icon: FaGlobeAsia, value: '30+', label: 'Countries Covered' },
  { icon: FaThumbsUp, value: '98%', label: 'Client Satisfaction' },
  { icon: FaHeadset, value: '24/7', label: 'Travel Support' },
  { icon: FaCalendarAlt, value: '15+', label: 'Years Experience' },
 
]

const TrustStatsBar = () => (
  <section aria-label="Bablons travel statistics" className="relative bg-[#102724] text-white">
    <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(110deg,rgba(16,39,36,0.7),rgba(10,27,24,0.97))]" />
    <div className="relative mx-auto grid max-w-[88rem] grid-cols-2 px-4 sm:grid-cols-3 sm:px-6 lg:grid-cols-5 lg:px-8">
      {stats.map((item, index) => {
        const Icon = item.icon

        return (
          <div
            key={item.label}
            className={`group flex min-h-[6.5rem] items-center justify-center gap-3 px-3 py-5 transition-colors hover:bg-white/[0.04] sm:gap-4 sm:px-5 lg:min-h-[7rem] ${index > 0 ? 'lg:border-l lg:border-white/15' : ''}`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-accent-300 transition-colors group-hover:bg-accent-300/15 sm:h-11 sm:w-11">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="text-2xl font-bold leading-none tracking-tight text-white sm:text-3xl">{item.value}</div>
              <div className="mt-1.5 text-xs font-medium text-white/70 sm:text-sm">{item.label}</div>
            </div>
          </div>
        )
      })}
    </div>
  </section>
)

export default TrustStatsBar
