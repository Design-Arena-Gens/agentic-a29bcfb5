'use client'

import { useEffect, useRef } from 'react'

export default function Home() {
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active')
        }
      })
    }, { threshold: 0.1 })

    const elements = document.querySelectorAll('.scroll-reveal')
    elements.forEach((el) => observerRef.current?.observe(el))

    return () => {
      elements.forEach((el) => observerRef.current?.unobserve(el))
    }
  }, [])

  return (
    <main className="bg-brutal-white min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-neon-yellow border-b-8 border-brutal-black p-4 sm:p-8 relative overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-neon-pink border-4 border-brutal-black rotate-12 animate-float hidden md:block"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-neon-blue border-4 border-brutal-black -rotate-12 animate-bounce-slow hidden md:block"></div>
        <div className="absolute top-1/2 right-10 w-24 h-24 bg-neon-green border-4 border-brutal-black rotate-45 animate-spin-slow hidden lg:block"></div>

        <div className="text-center z-10 max-w-5xl">
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black mb-8 animate-slide-up">
            <span className="inline-block bg-brutal-black text-brutal-white px-4 sm:px-8 py-2 sm:py-4 border-4 border-brutal-black shadow-brutal-xl transform -rotate-2 hover:rotate-0 transition-transform duration-300">
              NEOBRUTALIST
            </span>
          </h1>
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-12 animate-slide-up">
            <span className="inline-block bg-neon-pink text-brutal-white px-4 sm:px-6 py-2 sm:py-3 border-4 border-brutal-black shadow-brutal-xl transform rotate-1 hover:-rotate-1 transition-transform duration-300">
              EXTREME
            </span>
          </h2>
          <p className="text-xl sm:text-2xl md:text-3xl font-bold bg-brutal-white px-6 sm:px-8 py-3 sm:py-4 border-4 border-brutal-black shadow-brutal inline-block animate-slide-up max-w-full">
            PUSHING THE LIMITS OF DESIGN 🚀
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="min-h-screen bg-neon-blue border-b-8 border-brutal-black p-4 sm:p-8 md:p-16 flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="scroll-reveal">
            <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-8 md:mb-12 bg-brutal-black text-neon-yellow px-4 sm:px-8 py-4 sm:py-6 border-4 border-brutal-black shadow-brutal-xl inline-block transform -rotate-1">
              WHAT IS THIS?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-8 md:mt-16">
            <div className="scroll-reveal bg-neon-pink p-6 sm:p-8 md:p-12 border-4 border-brutal-black shadow-brutal-lg hover-lift hover:shadow-brutal-xl transform hover:-rotate-1 transition-all">
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 md:mb-6 text-brutal-white">BOLD</h3>
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-brutal-white">
                No subtle gradients here. Only MAXIMUM IMPACT with thick borders and EXTREME contrast!
              </p>
            </div>

            <div className="scroll-reveal bg-neon-green p-6 sm:p-8 md:p-12 border-4 border-brutal-black shadow-brutal-lg hover-lift hover:shadow-brutal-xl transform hover:rotate-1 transition-all">
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 md:mb-6 text-brutal-black">BRUTAL</h3>
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-brutal-black">
                Hard edges, thick shadows, and absolutely NO rounded corners. This is NEOBRUTALISM!
              </p>
            </div>

            <div className="scroll-reveal bg-brutal-white p-6 sm:p-8 md:p-12 border-4 border-brutal-black shadow-brutal-lg hover-lift hover:shadow-brutal-xl transform hover:rotate-1 transition-all">
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 md:mb-6 text-brutal-black">LOUD</h3>
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-brutal-black">
                Why whisper when you can SHOUT? Every element demands attention and GETS IT!
              </p>
            </div>

            <div className="scroll-reveal bg-neon-yellow p-6 sm:p-8 md:p-12 border-4 border-brutal-black shadow-brutal-lg hover-lift hover:shadow-brutal-xl transform hover:-rotate-1 transition-all">
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 md:mb-6 text-brutal-black">EXTREME</h3>
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-brutal-black">
                We don't do things halfway. This is design at MAXIMUM INTENSITY 24/7!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="min-h-screen bg-neon-pink border-b-8 border-brutal-black p-4 sm:p-8 md:p-16 flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="scroll-reveal mb-8 md:mb-16">
            <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black bg-brutal-white text-brutal-black px-4 sm:px-8 py-4 sm:py-6 border-4 border-brutal-black shadow-brutal-xl inline-block transform rotate-1">
              FEATURES
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { bg: 'bg-neon-yellow', title: 'ANIMATIONS', desc: 'Smooth scroll reveals that POP' },
              { bg: 'bg-neon-green', title: 'RESPONSIVE', desc: 'Looks BRUTAL on all devices' },
              { bg: 'bg-neon-blue', title: 'ACCESSIBLE', desc: 'High contrast for EVERYONE' },
              { bg: 'bg-brutal-white', title: 'FAST', desc: 'Built with Next.js SPEED' },
              { bg: 'bg-neon-orange', title: 'MODERN', desc: 'Tailwind CSS POWER' },
              { bg: 'bg-brutal-black text-neon-yellow', title: 'EXTREME', desc: 'No limits, only MAX' },
            ].map((feature, i) => (
              <div
                key={i}
                className={`scroll-reveal ${feature.bg} p-6 sm:p-8 border-4 border-brutal-black shadow-brutal hover-lift hover:shadow-brutal-lg transition-all transform hover:scale-105`}
              >
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black mb-3 md:mb-4">{feature.title}</h3>
                <p className="text-base sm:text-lg md:text-xl font-bold">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Section */}
      <section className="min-h-screen bg-neon-green border-b-8 border-brutal-black p-4 sm:p-8 md:p-16 flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="scroll-reveal mb-8 md:mb-16">
            <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black bg-brutal-black text-neon-pink px-4 sm:px-8 py-4 sm:py-6 border-4 border-brutal-black shadow-brutal-xl inline-block transform -rotate-2">
              INTERACT
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
            <div className="scroll-reveal space-y-6 md:space-y-8">
              <button className="w-full bg-neon-yellow text-brutal-black px-6 sm:px-8 py-4 sm:py-6 border-4 border-brutal-black shadow-brutal text-xl sm:text-2xl md:text-3xl font-black hover-lift hover:shadow-brutal-lg transform hover:-rotate-1 transition-all">
                CLICK ME!
              </button>
              <button className="w-full bg-neon-pink text-brutal-white px-6 sm:px-8 py-4 sm:py-6 border-4 border-brutal-black shadow-brutal text-xl sm:text-2xl md:text-3xl font-black hover-lift hover:shadow-brutal-lg transform hover:rotate-1 transition-all">
                NO, CLICK ME!
              </button>
              <button className="w-full bg-neon-blue text-brutal-white px-6 sm:px-8 py-4 sm:py-6 border-4 border-brutal-black shadow-brutal text-xl sm:text-2xl md:text-3xl font-black hover-lift hover:shadow-brutal-lg transform hover:-rotate-1 transition-all">
                I'M THE BEST!
              </button>
            </div>

            <div className="scroll-reveal bg-brutal-white p-6 sm:p-8 md:p-12 border-4 border-brutal-black shadow-brutal-xl">
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 md:mb-6">HOVER EFFECTS</h3>
              <p className="text-lg sm:text-xl md:text-2xl font-bold mb-6 md:mb-8">
                Every element RESPONDS to your interaction with MAXIMUM energy!
              </p>
              <div className="space-y-4">
                <div className="bg-neon-yellow p-4 border-4 border-brutal-black hover:translate-x-2 hover:translate-y-2 transition-transform duration-200 cursor-pointer">
                  <p className="font-black text-base sm:text-lg md:text-xl">SLIDE RIGHT →</p>
                </div>
                <div className="bg-neon-pink p-4 border-4 border-brutal-black hover:-translate-x-2 hover:-translate-y-2 transition-transform duration-200 cursor-pointer">
                  <p className="font-black text-brutal-white text-base sm:text-lg md:text-xl">← SLIDE LEFT</p>
                </div>
                <div className="bg-neon-green p-4 border-4 border-brutal-black hover:scale-110 transition-transform duration-200 cursor-pointer">
                  <p className="font-black text-base sm:text-lg md:text-xl">GROW BIG ↕</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="min-h-screen bg-neon-orange border-b-8 border-brutal-black p-4 sm:p-8 md:p-16 flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="scroll-reveal mb-8 md:mb-16">
            <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black bg-brutal-white text-brutal-black px-4 sm:px-8 py-4 sm:py-6 border-4 border-brutal-black shadow-brutal-xl inline-block transform rotate-2">
              GALLERY
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className={`scroll-reveal aspect-square border-4 border-brutal-black shadow-brutal hover-lift hover:shadow-brutal-lg transition-all ${
                  ['bg-neon-yellow', 'bg-neon-pink', 'bg-neon-blue', 'bg-neon-green'][i % 4]
                } flex items-center justify-center transform hover:scale-105`}
              >
                <span className="text-3xl sm:text-4xl md:text-6xl font-black">{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="min-h-screen bg-brutal-black border-b-8 border-brutal-black p-4 sm:p-8 md:p-16 flex items-center">
        <div className="max-w-5xl mx-auto text-center w-full">
          <div className="scroll-reveal mb-8 md:mb-12">
            <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-black text-neon-yellow mb-6 md:mb-8 animate-pulse">
              READY?
            </h2>
            <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-neon-pink mb-8 md:mb-12">
              JOIN THE BRUTAL REVOLUTION
            </p>
          </div>

          <div className="scroll-reveal space-y-6 md:space-y-8">
            <button className="w-full max-w-2xl bg-neon-yellow text-brutal-black px-8 sm:px-12 py-6 sm:py-8 border-4 border-neon-yellow shadow-brutal-pink text-2xl sm:text-3xl md:text-4xl font-black hover-lift hover:shadow-brutal-blue transform hover:scale-105 transition-all">
              GET STARTED NOW
            </button>
            <button className="w-full max-w-2xl bg-neon-green text-brutal-black px-8 sm:px-12 py-6 sm:py-8 border-4 border-neon-green shadow-brutal-blue text-2xl sm:text-3xl md:text-4xl font-black hover-lift hover:shadow-brutal-pink transform hover:scale-105 transition-all">
              LEARN MORE
            </button>
          </div>

          <div className="scroll-reveal mt-12 md:mt-20">
            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-brutal-white">
              NO COMPROMISES. NO SUBTLETY. ONLY <span className="text-neon-pink">MAXIMUM</span> <span className="text-neon-yellow">IMPACT</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neon-blue border-t-8 border-brutal-black p-6 sm:p-8 md:p-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-8">
            <div className="bg-brutal-white p-4 sm:p-6 border-4 border-brutal-black shadow-brutal">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black mb-3 md:mb-4">LINKS</h3>
              <ul className="space-y-2 font-bold text-base sm:text-lg">
                <li className="hover:translate-x-2 transition-transform cursor-pointer">→ HOME</li>
                <li className="hover:translate-x-2 transition-transform cursor-pointer">→ ABOUT</li>
                <li className="hover:translate-x-2 transition-transform cursor-pointer">→ CONTACT</li>
              </ul>
            </div>

            <div className="bg-brutal-white p-4 sm:p-6 border-4 border-brutal-black shadow-brutal">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black mb-3 md:mb-4">SOCIAL</h3>
              <ul className="space-y-2 font-bold text-base sm:text-lg">
                <li className="hover:translate-x-2 transition-transform cursor-pointer">→ TWITTER</li>
                <li className="hover:translate-x-2 transition-transform cursor-pointer">→ GITHUB</li>
                <li className="hover:translate-x-2 transition-transform cursor-pointer">→ DISCORD</li>
              </ul>
            </div>

            <div className="bg-brutal-white p-4 sm:p-6 border-4 border-brutal-black shadow-brutal">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black mb-3 md:mb-4">INFO</h3>
              <p className="font-bold text-base sm:text-lg">
                Built with Next.js, React, and Tailwind CSS. MAXIMUM BRUTALISM ACHIEVED.
              </p>
            </div>
          </div>

          <div className="text-center bg-brutal-black text-brutal-white p-4 sm:p-6 border-4 border-brutal-black">
            <p className="text-lg sm:text-xl md:text-2xl font-black">
              © 2025 NEOBRUTALIST EXTREME. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
