'use client'

import React from "react"

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

const FORM_ACCESS_KEY = '389b63bf-5559-487c-a370-0b8572c8eae9'

interface FormData {
  name: string
  email: string
  message: string
}

export default function ContactSection() {
  const [mounted, setMounted] = useState(false)
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setStatus('idle')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: FORM_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: 'New NFT Marketplace Contact'
        })
      })

      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setStatus('idle'), 3000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 3000)
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/10 rounded-full mix-blend-screen filter blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full mix-blend-screen filter blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Header */}
          <div className={`text-center mb-12 transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0'}`}>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="neon-text">Get in Touch</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Have questions? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
            </p>
          </div>

          {/* Contact grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Contact info */}
            <div className={`transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
              <div className="space-y-6">
                {[
                  {
                    title: 'WhatsApp',
                    description: 'Chat with us directly',
                    link: 'https://api.whatsapp.com/send?phone=2348034910529',
                    icon: '💬',
                    label: '+234 803 491 0529'
                  },
                  {
                    title: 'Twitter/X',
                    description: 'Follow for updates',
                    link: 'https://x.com/abqoyyum',
                    icon: '𝕏',
                    label: '@abqoyyum'
                  },
                  {
                    title: 'LinkedIn',
                    description: 'Connect professionally',
                    link: 'https://www.linkedin.com/in/abdul-qoyyum-761599266/',
                    icon: '💼',
                    label: 'Abdul Qoyyum'
                  },
                  {
                    title: 'TikTok',
                    description: 'See our latest content',
                    link: 'https://www.tiktok.com/@abqoyyum',
                    icon: '🎵',
                    label: '@abqoyyum'
                  }
                ].map((contact, idx) => (
                  <a
                    key={idx}
                    href={contact.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-card/40 backdrop-blur-sm rounded-2xl neon-border p-6 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-3xl group-hover:scale-110 transition-transform">{contact.icon}</div>
                      <div className="flex-1">
                        <h3 className="font-bold text-foreground mb-1">{contact.title}</h3>
                        <p className="text-sm text-muted-foreground mb-1">{contact.description}</p>
                        <p className="text-sm text-primary font-semibold group-hover:underline">{contact.label}</p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Contact form */}
            <div className={`transition-all duration-1000 ${mounted ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              <form onSubmit={handleSubmit} className="bg-card/40 backdrop-blur-sm rounded-2xl neon-border p-8 space-y-6">
                {/* Name field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder-muted-foreground transition-all"
                    placeholder="Your name"
                  />
                </div>

                {/* Email field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder-muted-foreground transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Message field */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder-muted-foreground transition-all resize-none"
                    placeholder="Your message..."
                  />
                </div>

                {/* Status message */}
                {status === 'success' && (
                  <div className="p-3 bg-accent/20 border border-accent/50 rounded-lg text-accent text-sm font-medium">
                    ✓ Message sent successfully! We&apos;ll get back to you soon.
                  </div>
                )}
                {status === 'error' && (
                  <div className="p-3 bg-destructive/20 border border-destructive/50 rounded-lg text-destructive text-sm font-medium">
                    ✗ Error sending message. Please try again.
                  </div>
                )}

                {/* Submit button */}
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg transition-all"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </Button>

                {/* Privacy note */}
                <p className="text-xs text-muted-foreground text-center">
                  We respect your privacy. Your information will only be used to respond to your inquiry.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
