import type { Metadata } from 'next'
import Hero from '@/components/hero'
import NFTShowcase from '@/components/nft-showcase'
import WalletIntegration from '@/components/wallet-integration'
import Analytics from '@/components/analytics-dashboard'
import Governance from '@/components/governance'
import ContactSection from '@/components/contact-section'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Web3 NFT Marketplace | Futuristic Digital Assets Trading',
  description: 'Experience the future of NFT trading with wallet integration, advanced analytics, and decentralized governance.',
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <NFTShowcase />
      <WalletIntegration />
      <Analytics />
      <Governance />
      <ContactSection />
      <Footer />
    </main>
  )
}
