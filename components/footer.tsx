'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Footer() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card/40 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className={`transition-all duration-1000 ${mounted ? 'animate-fade-in' : 'opacity-0'}`}>
            <h3 className="neon-text text-xl font-bold mb-4">Web3 NFT</h3>
            <p className="text-muted-foreground text-sm">
              Revolutionizing digital asset trading through cutting-edge Web3 technology and decentralized governance.
            </p>
          </div>

          {/* Product */}
          <div className={`transition-all duration-1000 ${mounted ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
            <h4 className="font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-2">
              {['Marketplace', 'Analytics', 'Wallet', 'Governance'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className={`transition-all duration-1000 ${mounted ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2">
              {['Documentation', 'API Docs', 'Community', 'Blog'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className={`transition-all duration-1000 ${mounted ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex gap-4">
              {[
                { name: 'Twitter', url: 'https://x.com/abqoyyum', emoji: '𝕏' },
                { name: 'LinkedIn', url: 'https://www.linkedin.com/in/abdul-qoyyum-761599266/', emoji: '💼' },
                { name: 'TikTok', url: 'https://www.tiktok.com/@abqoyyum', emoji: '🎵' },
                { name: 'WhatsApp', url: 'https://api.whatsapp.com/send?phone=2348034910529', emoji: '💬' }
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center text-lg hover:bg-primary/40 hover:border-primary/60 transition-all"
                  title={social.name}
                >
                  {social.emoji}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-muted-foreground text-sm">
          <p>© {currentYear} Web3 NFT Marketplace. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 p-4 bg-card/50 rounded-lg border border-border/50 text-xs text-muted-foreground">
          <p>
            <strong>Disclaimer:</strong> This is a demonstration platform. All data is simulated. Always conduct your own research before participating in any blockchain transactions.
          </p>
        </div>
      </div>
    </footer>
  )
}
