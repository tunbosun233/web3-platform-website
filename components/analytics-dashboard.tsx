'use client'

import { useEffect, useState } from 'react'

interface ChartBar {
  label: string
  value: number
  max: number
}

const chartData: ChartBar[] = [
  { label: 'Jan', value: 65, max: 100 },
  { label: 'Feb', value: 78, max: 100 },
  { label: 'Mar', value: 42, max: 100 },
  { label: 'Apr', value: 88, max: 100 },
  { label: 'May', value: 72, max: 100 },
  { label: 'Jun', value: 95, max: 100 },
]

const stats = [
  { label: 'Total Volume', value: '$2.5B', change: '+12.5%', positive: true },
  { label: 'Floor Price', value: '1.24 ETH', change: '+8.3%', positive: true },
  { label: 'Active Traders', value: '45.2K', change: '+15.2%', positive: true },
  { label: 'Avg Sale Price', value: '2.8 ETH', change: '-2.1%', positive: false },
]

export default function AnalyticsDashboard() {
  const [mounted, setMounted] = useState(false)
  const [animatedBars, setAnimatedBars] = useState<number[]>([])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      const timers = chartData.map((_, idx) =>
        setTimeout(() => {
          setAnimatedBars(prev => [...prev, idx])
        }, idx * 100)
      )
      return () => timers.forEach(t => clearTimeout(t))
    }
  }, [mounted])

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="neon-text">Real-Time Analytics</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Track market trends and make informed trading decisions
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className={`transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0'}`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="bg-card/40 backdrop-blur-sm rounded-2xl neon-border p-6 h-full">
                <p className="text-muted-foreground text-sm mb-2">{stat.label}</p>
                <h3 className="text-3xl font-bold text-foreground mb-3">{stat.value}</h3>
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                  stat.positive
                    ? 'bg-accent/20 text-accent'
                    : 'bg-destructive/20 text-destructive'
                }`}>
                  {stat.change}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chart Section */}
        <div className={`transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
          <div className="bg-card/40 backdrop-blur-sm rounded-2xl neon-border p-8">
            <h3 className="text-2xl font-bold text-foreground mb-8">Market Volume (6 Months)</h3>

            {/* Chart */}
            <div className="flex items-end justify-between gap-4 h-64">
              {chartData.map((data, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  {/* Bar with animation */}
                  <div className="w-full bg-card/50 rounded-t-lg relative overflow-hidden mb-3" style={{ height: '200px' }}>
                    <div
                      className="absolute bottom-0 w-full rounded-t-lg transition-all duration-1000 ease-out"
                      style={{
                        height: animatedBars.includes(idx) ? `${(data.value / data.max) * 100}%` : '0%',
                        background: `linear-gradient(180deg, hsl(${270 + idx * 15}, 100%, 60%), hsl(${270 + idx * 15}, 80%, 50%))`
                      }}
                    >
                      <div className="absolute inset-0 opacity-30 mix-blend-screen" style={{
                        backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)'
                      }} />
                    </div>
                  </div>
                  {/* Label */}
                  <span className="text-sm text-muted-foreground font-semibold">{data.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {[
            {
              title: 'Top Performers',
              items: ['Nebula Genesis', 'Quantum Echo', 'Void Walker'],
              icon: '📈'
            },
            {
              title: 'Trending Collections',
              items: ['Crystal Nexus', 'Cosmic Flux', 'Prismatic Nova'],
              icon: '🔥'
            }
          ].map((section, idx) => (
            <div
              key={idx}
              className={`transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0'}`}
              style={{ animationDelay: `${0.5 + idx * 0.1}s` }}
            >
              <div className="bg-card/40 backdrop-blur-sm rounded-2xl neon-border p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">{section.icon}</span>
                  <h3 className="text-lg font-bold text-foreground">{section.title}</h3>
                </div>
                <ul className="space-y-3">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                      <div className="w-2 h-2 rounded-full bg-primary/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
