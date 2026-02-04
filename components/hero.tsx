'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-secondary/20 rounded-full mix-blend-screen filter blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-1/6 w-72 h-72 bg-accent/15 rounded-full mix-blend-screen filter blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(168, 85, 247, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className={`inline-block mb-6 px-4 py-2 rounded-full border neon-border transition-all duration-1000 ${mounted ? 'animate-fade-in' : 'opacity-0'}`}>
          <span className="neon-text text-sm font-medium">🚀 The Future of Digital Assets</span>
        </div>

        {/* Main title */}
        <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0 translate-y-8'}`}>
          <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-gradient">
            NFT Marketplace
          </span>
          <br />
          <span className="text-foreground animate-glow">Reimagined</span>
        </h1>

        {/* Subtitle */}
        <p className={`text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '0.2s' }}>
          Trade, discover, and govern the future of digital assets with cutting-edge Web3 technology, real-time analytics, and decentralized control.
        </p>

        {/* CTA Buttons */}
        <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '0.4s' }}>
          <Link href="#wallet">
            <Button size="lg" className="px-8 bg-primary hover:bg-primary/90 text-primary-foreground neon-border">
              Connect Wallet
            </Button>
          </Link>
          <Link href="#contact">
            <Button size="lg" variant="outline" className="px-8 neon-border text-primary hover:bg-primary/10 bg-transparent">
              Get Started
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className={`grid grid-cols-3 gap-8 mt-16 transition-all duration-1000 ${mounted ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
          {[
            { label: 'NFTs Traded', value: '50K+' },
            { label: 'Active Users', value: '25K+' },
            { label: 'Total Volume', value: '$250M+' }
          ].map((stat, i) => (
            <div key={i} className="p-4 rounded-lg neon-border group hover:shadow-lg transition-all hover:shadow-primary/50">
              <p className="text-2xl font-bold text-accent mb-2">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
