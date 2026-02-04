'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

interface Wallet {
  name: string
  icon: string
  description: string
  delay: number
}

const wallets: Wallet[] = [
  { name: 'MetaMask', icon: '🦊', description: 'Connect your MetaMask wallet', delay: 0 },
  { name: 'WalletConnect', icon: '🔗', description: 'Universal Web3 wallet connector', delay: 0.1 },
  { name: 'Coinbase', icon: '₿', description: 'Coinbase Wallet integration', delay: 0.2 },
  { name: 'Ledger', icon: '🔐', description: 'Secure hardware wallet', delay: 0.3 },
]

export default function WalletIntegration() {
  const [mounted, setMounted] = useState(false)
  const [connected, setConnected] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleConnect = (wallet: string) => {
    setConnected(wallet)
    setTimeout(() => setConnected(null), 2000)
  }

  return (
    <section id="wallet" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-0 w-96 h-96 bg-secondary/10 rounded-full mix-blend-screen filter blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full mix-blend-screen filter blur-3xl" />
        </div>

        {/* Header */}
        <div className={`text-center mb-16 relative z-10 transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="neon-text">Connect Your Wallet</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Seamlessly integrate with your favorite Web3 wallet providers
          </p>
        </div>

        {/* Wallet options */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {wallets.map((wallet) => (
            <div
              key={wallet.name}
              className={`transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0'}`}
              style={{ animationDelay: `${wallet.delay}s` }}
            >
              <div className="group relative bg-card/40 backdrop-blur-sm rounded-2xl neon-border p-6 h-full flex flex-col justify-between hover:shadow-lg hover:shadow-primary/30 transition-all duration-300">
                {/* Icon */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {wallet.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-2">{wallet.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6">{wallet.description}</p>
                </div>

                {/* Button */}
                <Button
                  onClick={() => handleConnect(wallet.name)}
                  className={`w-full transition-all duration-300 ${
                    connected === wallet.name
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-primary hover:bg-primary/90 text-primary-foreground'
                  }`}
                >
                  {connected === wallet.name ? '✓ Connected' : 'Connect'}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 relative z-10">
          {[
            {
              title: 'Multi-Chain Support',
              description: 'Trade across Ethereum, Polygon, Arbitrum, and more',
              icon: '⛓️'
            },
            {
              title: 'Instant Settlements',
              description: 'Lightning-fast transactions with minimal gas fees',
              icon: '⚡'
            },
            {
              title: 'Secure & Audited',
              description: 'Bank-level security with full smart contract audits',
              icon: '🔒'
            }
          ].map((feature, idx) => (
            <div
              key={idx}
              className={`transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0'}`}
              style={{ animationDelay: `${0.4 + idx * 0.1}s` }}
            >
              <div className="bg-card/40 backdrop-blur-sm rounded-2xl neon-border p-6 hover:shadow-lg hover:shadow-accent/30 transition-all">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
