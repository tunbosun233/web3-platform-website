'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

interface Proposal {
  id: number
  title: string
  description: string
  yesVotes: number
  noVotes: number
  votesRequired: number
  status: 'active' | 'passed' | 'failed'
}

const proposals: Proposal[] = [
  {
    id: 1,
    title: 'Increase Governance Pool to 100M',
    description: 'Allocate additional resources to strengthen platform governance',
    yesVotes: 78,
    noVotes: 12,
    votesRequired: 100,
    status: 'active'
  },
  {
    id: 2,
    title: 'Launch Layer 2 Deployment',
    description: 'Expand to Arbitrum and Optimism networks',
    yesVotes: 92,
    noVotes: 8,
    votesRequired: 100,
    status: 'passed'
  },
  {
    id: 3,
    title: 'NFT Royalty Standard v2',
    description: 'Implement enhanced royalty distribution for creators',
    yesVotes: 45,
    noVotes: 55,
    votesRequired: 100,
    status: 'failed'
  }
]

export default function Governance() {
  const [mounted, setMounted] = useState(false)
  const [userVotes, setUserVotes] = useState<Record<number, 'yes' | 'no' | null>>({})

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleVote = (proposalId: number, vote: 'yes' | 'no') => {
    setUserVotes(prev => ({
      ...prev,
      [proposalId]: prev[proposalId] === vote ? null : vote
    }))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-primary'
      case 'passed':
        return 'text-accent'
      case 'failed':
        return 'text-destructive'
      default:
        return 'text-muted-foreground'
    }
  }

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full mix-blend-screen filter blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full mix-blend-screen filter blur-3xl" />
        </div>

        {/* Header */}
        <div className={`text-center mb-16 relative z-10 transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="neon-text">Decentralized Governance</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Have your voice heard. Vote on proposals that shape the future of the platform
          </p>
        </div>

        {/* Token info */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 relative z-10 transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
          {[
            { label: 'Total Supply', value: '1B', icon: '💰' },
            { label: 'Staking APY', value: '24%', icon: '📈' },
            { label: 'DAO Treasury', value: '$500M', icon: '🏦' }
          ].map((item, idx) => (
            <div key={idx} className="bg-card/40 backdrop-blur-sm rounded-2xl neon-border p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{item.icon}</span>
                <p className="text-muted-foreground text-sm">{item.label}</p>
              </div>
              <h3 className="text-2xl font-bold text-foreground">{item.value}</h3>
            </div>
          ))}
        </div>

        {/* Proposals */}
        <div className="space-y-6 relative z-10">
          {proposals.map((proposal, idx) => (
            <div
              key={proposal.id}
              className={`transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0'}`}
              style={{ animationDelay: `${0.2 + idx * 0.1}s` }}
            >
              <div className="bg-card/40 backdrop-blur-sm rounded-2xl neon-border p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold text-foreground">{proposal.title}</h3>
                      <span className={`text-sm px-3 py-1 rounded-full font-semibold capitalize ${getStatusColor(proposal.status)}`}>
                        {proposal.status === 'active' && '🔴 Active'}
                        {proposal.status === 'passed' && '✅ Passed'}
                        {proposal.status === 'failed' && '❌ Failed'}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{proposal.description}</p>
                  </div>
                </div>

                {/* Voting bars */}
                <div className="space-y-4 mb-6">
                  {/* Yes votes */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-accent">Yes</span>
                      <span className="text-sm font-semibold">{proposal.yesVotes}%</span>
                    </div>
                    <div className="w-full bg-card/50 rounded-full h-3 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-primary to-accent"
                        style={{ width: `${proposal.yesVotes}%` }}
                      />
                    </div>
                  </div>

                  {/* No votes */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-destructive">No</span>
                      <span className="text-sm font-semibold">{proposal.noVotes}%</span>
                    </div>
                    <div className="w-full bg-card/50 rounded-full h-3 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-destructive to-red-700"
                        style={{ width: `${proposal.noVotes}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Vote buttons */}
                {proposal.status === 'active' && (
                  <div className="flex gap-4 flex-wrap">
                    <Button
                      onClick={() => handleVote(proposal.id, 'yes')}
                      className={`flex-1 min-w-32 transition-all ${
                        userVotes[proposal.id] === 'yes'
                          ? 'bg-accent text-accent-foreground'
                          : 'bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50'
                      }`}
                      variant={userVotes[proposal.id] === 'yes' ? 'default' : 'outline'}
                    >
                      👍 Vote Yes
                    </Button>
                    <Button
                      onClick={() => handleVote(proposal.id, 'no')}
                      className={`flex-1 min-w-32 transition-all ${
                        userVotes[proposal.id] === 'no'
                          ? 'bg-destructive text-destructive-foreground'
                          : 'bg-destructive/20 hover:bg-destructive/30 text-destructive border border-destructive/50'
                      }`}
                      variant={userVotes[proposal.id] === 'no' ? 'default' : 'outline'}
                    >
                      👎 Vote No
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
