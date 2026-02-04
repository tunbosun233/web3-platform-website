'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

interface NFT {
  id: number
  name: string
  price: string
  image: string
  rarity: string
  floor: string
}

const nfts: NFT[] = [
  { id: 1, name: 'Nebula Genesis', price: '5.8 ETH', image: '🌌', rarity: 'Legendary', floor: '4.2 ETH' },
  { id: 2, name: 'Quantum Echo', price: '3.2 ETH', image: '⚡', rarity: 'Epic', floor: '2.1 ETH' },
  { id: 3, name: 'Crystal Nexus', price: '2.1 ETH', image: '💎', rarity: 'Rare', floor: '1.5 ETH' },
  { id: 4, name: 'Void Walker', price: '7.5 ETH', image: '🌑', rarity: 'Legendary', floor: '5.9 ETH' },
  { id: 5, name: 'Cosmic Flux', price: '4.3 ETH', image: '✨', rarity: 'Epic', floor: '3.1 ETH' },
  { id: 6, name: 'Prismatic Nova', price: '6.2 ETH', image: '🌀', rarity: 'Legendary', floor: '4.8 ETH' },
]

export default function NFTShowcase() {
  const [mounted, setMounted] = useState(false)
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="neon-text">Featured Collections</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore the most coveted digital assets in the metaverse
          </p>
        </div>

        {/* NFT Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {nfts.map((nft, idx) => (
            <div
              key={nft.id}
              className={`group relative transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0'}`}
              style={{ animationDelay: `${idx * 0.1}s` }}
              onMouseEnter={() => setHoveredId(nft.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Card */}
              <div className="relative bg-card/40 backdrop-blur-sm rounded-2xl overflow-hidden neon-border p-1 h-full">
                {/* Animated glow on hover */}
                {hoveredId === nft.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 animate-pulse" />
                )}

                <div className="relative bg-card/60 rounded-xl p-6 h-full flex flex-col">
                  {/* Image area */}
                  <div className="flex-1 flex items-center justify-center mb-6 text-7xl opacity-75 group-hover:opacity-100 transition-all transform group-hover:scale-110">
                    {nft.image}
                  </div>

                  {/* NFT Info */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">{nft.name}</h3>
                      <div className="flex items-center justify-between">
                        <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                          nft.rarity === 'Legendary' ? 'bg-accent/20 text-accent' :
                          nft.rarity === 'Epic' ? 'bg-primary/20 text-primary' :
                          'bg-secondary/20 text-secondary'
                        }`}>
                          {nft.rarity}
                        </span>
                      </div>
                    </div>

                    {/* Price info */}
                    <div className="border-t border-border pt-4 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground text-sm">Current Price</span>
                        <span className="text-primary font-bold">{nft.price}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground text-sm">Floor Price</span>
                        <span className="text-secondary text-sm">{nft.floor}</span>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-2 pt-4">
                      <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground text-sm">
                        Buy Now
                      </Button>
                      <Button variant="outline" className="flex-1 neon-border text-sm bg-transparent">
                        Bid
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
