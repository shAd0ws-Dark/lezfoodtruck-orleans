'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  Flame,
  MapPin,
  Phone,
  Clock,
  ChevronDown,
  Instagram,
  Star,
  ExternalLink,
  X,
  Menu as MenuIcon,
  Truck,
  Award,
  Heart,
} from 'lucide-react'

/* ============================================
   DATA
   ============================================ */

const menuItems = [
  {
    id: 1,
    name: 'Le Classique',
    description: 'Steak braisé, cheddar fondu, oignons caramélisés',
    price: '9.90',
    image: '/images/burger-classic.png',
    badge: 'Best-seller',
    badgeColor: 'bg-[#FF6A00]',
  },
  {
    id: 2,
    name: 'Le Fumé',
    description: 'Double bacon crispy, cheddar affiné, sauce fumée',
    price: '12.50',
    image: '/images/burger-bacon.png',
    badge: 'Favori',
    badgeColor: 'bg-[#FFA500]',
  },
  {
    id: 3,
    name: 'Le Volcan',
    description: 'Poulet croustillant, jalapeños, mayo épicée',
    price: '10.90',
    image: '/images/burger-chicken.png',
    badge: 'Épicé 🔥',
    badgeColor: 'bg-red-600',
  },
  {
    id: 4,
    name: 'Le Double',
    description: 'Double steak, double cheddar, cornichons, moutarde',
    price: '13.90',
    image: '/images/burger-double.png',
    badge: 'Gourmand',
    badgeColor: 'bg-[#FFA500]',
  },
  {
    id: 5,
    name: 'Le Signature',
    description: 'Steak braisé, truffe, foie gras, roquette',
    price: '15.90',
    image: '/images/burger-signature.png',
    badge: 'Premium',
    badgeColor: 'bg-[#FF6A00]',
  },
]

const galleryImages = [
  { src: '/images/gallery-frites.png', alt: 'Frites truffe', likes: '342' },
  { src: '/images/gallery-shake.png', alt: 'Milkshake premium', likes: '287' },
  { src: '/images/gallery-nachos.png', alt: 'Nachos loaded', likes: '198' },
  { src: '/images/gallery-wings.png', alt: 'Chicken wings', likes: '456' },
  { src: '/images/gallery-hotdog.png', alt: 'Hot dog grillé', likes: '231' },
  { src: '/images/burger-bacon.png', alt: 'Burger fumé', likes: '512' },
]

const deliveryPlatforms = [
  {
    name: 'Uber Eats',
    icon: '🛵',
    color: 'bg-[#06C167]',
    hoverColor: 'hover:bg-[#05a857]',
    link: '#',
  },
  {
    name: 'Deliveroo',
    icon: '🚴',
    color: 'bg-[#00CCBC]',
    hoverColor: 'hover:bg-[#00b3a5]',
    link: '#',
  },
  {
    name: 'Just Eat',
    icon: '🍔',
    color: 'bg-[#FA5200]',
    hoverColor: 'hover:bg-[#e04a00]',
    link: '#',
  },
]

const storyPoints = [
  { icon: Flame, title: 'Braisé à Feu Vif', desc: 'Chaque steak est braisé lentement sur flame vive pour un goût unique.' },
  { icon: Award, title: 'Ingrédients Premium', desc: 'Bœuf français, pains briochés artisanaux, fromages affinés.' },
  { icon: Heart, title: 'Fait avec Passion', desc: 'Chaque burger est préparé à la commande, rien de précuit.' },
  { icon: Truck, title: 'Livraison Express', desc: 'Orléans et alentours. Vraiment rapide, vraiment chaud.' },
]

/* ============================================
   SCROLL REVEAL HOOK
   ============================================ */

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, isVisible }
}

function RevealSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useScrollReveal()

  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

/* ============================================
   SMOKE COMPONENT
   ============================================ */

function SmokeParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="smoke-particle" style={{ left: '30%', bottom: '10%' }} />
      <div className="smoke-particle smoke-particle-delayed" />
      <div className="smoke-particle smoke-particle-delayed-2" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent z-10" />
    </div>
  )
}

/* ============================================
   NAVIGATION
   ============================================ */

function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = useCallback((id: string) => {
    setIsOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? 'bg-[#050505]/95 backdrop-blur-md border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollTo('hero')} className="flex items-center gap-2 group">
            <span className="text-2xl sm:text-3xl font-black tracking-tighter gradient-text-fire">
              LE Z
            </span>
            <div className="hidden sm:block">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#888] block leading-none">
                Burgers Braisé
              </span>
              <span className="text-[8px] uppercase tracking-[0.25em] text-[#555] block">
                Orléans
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: 'Menu', id: 'menu' },
              { label: 'Commander', id: 'order' },
              { label: 'Histoire', id: 'story' },
              { label: 'Galerie', id: 'gallery' },
              { label: 'Nous trouver', id: 'location' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-sm uppercase tracking-[0.2em] text-[#888] hover:text-[#FF6A00] transition-colors duration-300"
              >
                {item.label}
              </button>
            ))}
            <a
              href="tel:+33628327407"
              className="ml-4 px-5 py-2.5 bg-[#FF6A00] text-[#050505] rounded-full text-sm font-bold uppercase tracking-wider hover:bg-[#FFA500] transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,106,0,0.4)]"
            >
              Appeler
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center text-[#F5F5F5]"
            aria-label="Menu"
          >
            {isOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[99] bg-[#050505]/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {[
              { label: 'Menu', id: 'menu' },
              { label: 'Commander', id: 'order' },
              { label: 'Histoire', id: 'story' },
              { label: 'Galerie', id: 'gallery' },
              { label: 'Nous trouver', id: 'location' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-2xl font-bold uppercase tracking-[0.3em] text-[#F5F5F5] hover:text-[#FF6A00] transition-colors duration-300"
              >
                {item.label}
              </button>
            ))}
            <a
              href="tel:+33628327407"
              className="mt-4 px-8 py-4 bg-[#FF6A00] text-[#050505] rounded-full text-lg font-bold uppercase tracking-wider cta-pulse"
            >
              <Phone size={20} className="inline mr-2" />
              Appeler maintenant
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ============================================
   HERO SECTION
   ============================================ */

function HeroSection() {
  const { scrollYProgress } = useScroll()
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 1.1])
  const textY = useTransform(scrollYProgress, [0, 0.15], [0, 80])

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ scale: heroScale }}>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-burger.png')" }}
        />
        <div className="hero-gradient-overlay absolute inset-0" />
        <div className="absolute inset-0 bg-[#050505]/40" />
      </motion.div>

      {/* Grill texture overlay */}
      <div className="absolute inset-0 grill-texture z-[1] opacity-30" />

      {/* Animated ember particles */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#FF6A00] rounded-full"
            style={{
              left: `${15 + i * 15}%`,
              bottom: '10%',
            }}
            animate={{
              y: [-20, -150 - Math.random() * 100],
              opacity: [0, 0.8, 0],
              scale: [0.5, 1, 0],
            }}
            transition={{
              duration: 2.5 + Math.random() * 1.5,
              repeat: Infinity,
              delay: i * 0.5,
              ease: 'easeOut',
            }}
          />
        ))}
      </div>

      {/* Smoke particles */}
      <SmokeParticles />

      {/* Content */}
      <motion.div
        className="relative z-[2] text-center px-4 max-w-4xl mx-auto"
        style={{ opacity: heroOpacity, y: textY }}
      >
        {/* Pre-title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex items-center justify-center gap-2 mb-4 sm:mb-6"
        >
          <Flame size={16} className="text-[#FF6A00]" />
          <span className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#FF6A00] font-medium">
            Orléans
          </span>
          <Flame size={16} className="text-[#FF6A00]" />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] mb-4 sm:mb-6"
        >
          <span className="block text-[#F5F5F5]">LE VRAI</span>
          <span className="block gradient-text-fire neon-text">BURGER BRAISÉ</span>
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ delay: 1, duration: 0.8 }}
            className="block h-1 bg-gradient-to-r from-transparent via-[#FF6A00] to-transparent mt-2 sm:mt-4 mx-auto max-w-xs"
          />
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-base sm:text-lg md:text-xl text-[#888] tracking-wide mb-8 sm:mb-12"
        >
          Pas un fast-food. <span className="text-[#F5F5F5] font-medium">Une expérience.</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo('order')}
            className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-[#FF6A00] text-[#050505] rounded-full text-base sm:text-lg font-black uppercase tracking-wider cta-pulse hover:bg-[#FFA500] transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,106,0,0.5)] flex items-center justify-center gap-2"
          >
            <Flame size={20} />
            Commander maintenant
          </button>
          <button
            onClick={() => scrollTo('location')}
            className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 border-2 border-[#F5F5F5]/20 text-[#F5F5F5] rounded-full text-base sm:text-lg font-bold uppercase tracking-wider hover:border-[#FF6A00]/50 hover:text-[#FF6A00] transition-all duration-300 flex items-center justify-center gap-2"
          >
            <MapPin size={20} />
            Nous trouver
          </button>
        </motion.div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-8 sm:mt-12 flex items-center justify-center gap-1 text-[#FFA500]"
        >
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill="currentColor" />
          ))}
          <span className="ml-2 text-xs sm:text-sm text-[#888]">
            Le burger préféré à Orléans
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#555]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={20} className="text-[#555]" />
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ============================================
   ORDER CTA SECTION (IMMEDIATE)
   ============================================ */

function OrderCTASection() {
  return (
    <section id="order" className="relative py-12 sm:py-16 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <RevealSection>
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-[#111] via-[#0A0A0A] to-[#111] border border-[#1A1A1A] p-6 sm:p-10 md:p-12">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6A00]/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#FFA500]/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="relative z-10 text-center">
              {/* Urgency Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF6A00]/10 border border-[#FF6A00]/20 mb-6 urgency-badge">
                <Clock size={12} className="text-[#FF6A00]" />
                <span className="text-xs uppercase tracking-wider text-[#FF6A00] font-semibold">
                  Disponible aujourd&apos;hui
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight mb-3">
                Comment veux-tu <span className="gradient-text-fire">commander</span> ?
              </h2>
              <p className="text-[#888] text-sm sm:text-base mb-8 sm:mb-10">
                Livraison express ou retrait sur place — c&apos;est toi qui choisis.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto">
                {/* Delivery Platforms */}
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#555] mb-3">Livraison en ligne</p>
                  {deliveryPlatforms.map((platform) => (
                    <a
                      key={platform.name}
                      href={platform.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`delivery-btn flex items-center gap-4 w-full px-5 py-4 rounded-xl ${platform.color} ${platform.hoverColor} text-white font-bold`}
                    >
                      <span className="text-2xl">{platform.icon}</span>
                      <span className="flex-1 text-left">{platform.name}</span>
                      <ExternalLink size={16} className="opacity-70" />
                    </a>
                  ))}
                </div>

                {/* Direct Order */}
                <div className="flex flex-col items-center justify-center gap-4 bg-[#111] border border-[#1A1A1A] rounded-xl p-6 sm:p-8">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#555] mb-2">Commande directe</p>
                  <a
                    href="tel:+33628327407"
                    className="w-full flex flex-col items-center gap-3 py-6 bg-[#050505] border border-[#FF6A00]/20 rounded-xl hover:border-[#FF6A00]/50 transition-all duration-300 group"
                  >
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FF6A00] flex items-center justify-center cta-pulse-phone group-hover:bg-[#FFA500] transition-colors">
                      <Phone size={24} className="text-[#050505]" />
                    </div>
                    <span className="text-lg sm:text-xl font-black text-[#F5F5F5] tracking-wide">
                      CALL NOW
                    </span>
                    <span className="text-sm text-[#888]">+33 6 28 32 74 07</span>
                  </a>
                  <p className="text-xs text-[#555] text-center">
                    Appelle directement pour une commande personnalisée
                  </p>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  )
}

/* ============================================
   MENU SECTION
   ============================================ */

function MenuSection() {
  return (
    <section id="menu" className="relative py-16 sm:py-24 bg-[#050505] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grill-texture opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF6A00]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <RevealSection className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-[#FF6A00] font-semibold mb-3">
            Notre carte
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
            Les <span className="gradient-text-fire">Burgers</span>
          </h2>
          <p className="text-[#888] max-w-lg mx-auto text-sm sm:text-base">
            Chaque burger est une création unique, braisée à la commande avec des ingrédients premium.
          </p>
        </RevealSection>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {menuItems.map((item, index) => (
            <RevealSection key={item.id} delay={index * 100}>
              <div className="menu-card group relative bg-[#111] border border-[#1A1A1A] rounded-2xl overflow-hidden hover:border-[#FF6A00]/30">
                {/* Image */}
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="menu-card-image w-full h-full object-cover"
                    loading="lazy"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
                  {/* Badge */}
                  <div className={`absolute top-3 left-3 px-3 py-1 ${item.badgeColor} text-white text-[10px] font-bold uppercase tracking-wider rounded-full`}>
                    {item.badge}
                  </div>
                  {/* Glow effect on hover */}
                  <div className="menu-card-glow absolute inset-0 bg-[#FF6A00]/10 pointer-events-none" />
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight group-hover:text-[#FF6A00] transition-colors duration-300">
                      {item.name}
                    </h3>
                    <span className="text-xl sm:text-2xl font-black gradient-text-fire whitespace-nowrap">
                      {item.price}€
                    </span>
                  </div>
                  <p className="text-sm text-[#888] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>

        {/* Urgency message */}
        <RevealSection className="mt-10 sm:mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-500/10 border border-red-500/20">
            <Flame size={14} className="text-red-500 urgency-badge" />
            <span className="text-sm text-red-400 font-semibold">
              Commande avant rupture — quantités limitées chaque jour
            </span>
          </div>
        </RevealSection>
      </div>
    </section>
  )
}

/* ============================================
   DELIVERY PLATFORMS SECTION
   ============================================ */

function DeliverySection() {
  return (
    <section className="relative py-12 sm:py-16 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <RevealSection className="text-center">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-[#FF6A00] font-semibold mb-3">
            Livraison
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight mb-4">
            Reçois-le <span className="gradient-text-fire">chez toi</span>
          </h2>
          <p className="text-[#888] text-sm sm:text-base mb-8 sm:mb-10 max-w-md mx-auto">
            Commande sur ta plateforme préférée et savoure nos burgers braisés sans te déplacer.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {deliveryPlatforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.link}
                target="_blank"
                rel="noopener noreferrer"
                className="delivery-btn group flex items-center gap-3 px-6 sm:px-8 py-4 sm:py-5 bg-[#111] border border-[#1A1A1A] rounded-2xl hover:border-[#FF6A00]/30"
              >
                <span className="text-3xl">{platform.icon}</span>
                <div className="text-left">
                  <p className="text-sm sm:text-base font-bold text-[#F5F5F5] group-hover:text-[#FF6A00] transition-colors">
                    {platform.name}
                  </p>
                  <p className="text-xs text-[#555]">Commander</p>
                </div>
              </a>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  )
}

/* ============================================
   STORY SECTION
   ============================================ */

function StorySection() {
  return (
    <section id="story" className="relative py-16 sm:py-24 bg-[#050505] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 metal-brushed" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FF6A00]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <RevealSection className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-[#FF6A00] font-semibold mb-3">
            Notre histoire
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
            Pourquoi <span className="gradient-text-fire">Le Z</span> ?
          </h2>
          <p className="text-[#888] max-w-lg mx-auto text-sm sm:text-base">
            Pas un fast-food de plus. Un lieu où chaque burger raconte une histoire de passion et de feu.
          </p>
        </RevealSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {storyPoints.map((point, index) => (
            <RevealSection key={index} delay={index * 100}>
              <div className="group text-center p-6 sm:p-8 bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl hover:border-[#FF6A00]/20 transition-all duration-500 hover:-translate-y-1">
                <div className="w-14 h-14 mx-auto mb-4 sm:mb-5 rounded-full bg-[#FF6A00]/10 flex items-center justify-center group-hover:bg-[#FF6A00]/20 transition-colors duration-300">
                  <point.icon size={24} className="text-[#FF6A00]" />
                </div>
                <h3 className="text-base sm:text-lg font-black uppercase tracking-tight mb-2 group-hover:text-[#FF6A00] transition-colors">
                  {point.title}
                </h3>
                <p className="text-sm text-[#888] leading-relaxed">
                  {point.desc}
                </p>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================
   INSTAGRAM GALLERY SECTION
   ============================================ */

function GallerySection() {
  return (
    <section id="gallery" className="relative py-16 sm:py-24 bg-[#0A0A0A] overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <RevealSection className="text-center mb-10 sm:mb-14">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-[#FF6A00] font-semibold mb-3">
            @lez.burger
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
            Sur <span className="gradient-text-fire">Instagram</span>
          </h2>
          <p className="text-[#888] max-w-lg mx-auto text-sm sm:text-base">
            Rejoins notre communauté et découvre les coulisses de Le Z.
          </p>
        </RevealSection>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {galleryImages.map((img, index) => (
            <RevealSection key={index} delay={index * 80}>
              <div className="insta-item rounded-xl sm:rounded-2xl overflow-hidden aspect-square cursor-pointer group">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Hover Overlay */}
                <div className="insta-overlay absolute inset-0 bg-[#050505]/60 backdrop-blur-sm flex flex-col items-center justify-center gap-2">
                  <Instagram size={28} className="text-[#F5F5F5]" />
                  <span className="text-[#F5F5F5] font-bold text-sm">{img.alt}</span>
                  <div className="flex items-center gap-1">
                    <Heart size={14} className="text-[#FF6A00]" fill="currentColor" />
                    <span className="text-xs text-[#888]">{img.likes}</span>
                  </div>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>

        {/* CTA */}
        <RevealSection className="mt-8 sm:mt-10 text-center">
          <a
            href="https://instagram.com/lez.burger"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border border-[#1A1A1A] rounded-full text-sm font-bold uppercase tracking-wider text-[#F5F5F5] hover:border-[#FF6A00]/30 hover:text-[#FF6A00] transition-all duration-300"
          >
            <Instagram size={18} />
            Suivre @lez.burger
          </a>
        </RevealSection>
      </div>
    </section>
  )
}

/* ============================================
   LOCATION SECTION
   ============================================ */

function LocationSection() {
  return (
    <section id="location" className="relative py-16 sm:py-24 bg-[#050505] overflow-hidden">
      <div className="absolute inset-0 grill-texture opacity-10" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6A00]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <RevealSection>
          <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 items-center">
            {/* Map / Visual Block */}
            <div className="w-full lg:w-1/2">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#111] border border-[#1A1A1A] aspect-video lg:aspect-[4/3]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d40788.85!2d1.89!3d47.90!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e4f5e8f3a0a1a7%3A0x40b82c3688c5920!2sOrl%C3%A9ans!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localisation Le Z - Orléans"
                />
                {/* Orange overlay glow */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Info */}
            <div className="w-full lg:w-1/2">
              <span className="inline-block text-xs uppercase tracking-[0.3em] text-[#FF6A00] font-semibold mb-3">
                Nous trouver
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
                <span className="gradient-text-fire">Orléans</span>
                <br />et alentours
              </h2>
              <p className="text-[#888] text-sm sm:text-base mb-6 leading-relaxed">
                Disponible à Orléans et dans toute la zone de livraison. Appelle-nous pour vérifier si ton quartier est couvert.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#FF6A00]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-[#FF6A00]" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Orléans, Centre-Val de Loire</p>
                    <p className="text-xs text-[#888]">France</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#FF6A00]/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-[#FF6A00]" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">+33 6 28 32 74 07</p>
                    <p className="text-xs text-[#888]">Du mardi au dimanche</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#FF6A00]/10 flex items-center justify-center flex-shrink-0">
                    <Clock size={18} className="text-[#FF6A00]" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">11h30 - 22h00</p>
                    <p className="text-xs text-[#888]">Horaires variables — appelle pour confirmer</p>
                  </div>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Orl%C3%A9ans,+France"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-[#FF6A00] text-[#050505] rounded-full font-bold text-sm uppercase tracking-wider hover:bg-[#FFA500] transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,106,0,0.4)]"
              >
                <MapPin size={18} />
                Voir l&apos;emplacement
              </a>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  )
}

/* ============================================
   FINAL CTA SECTION
   ============================================ */

function FinalCTASection() {
  return (
    <section className="relative py-16 sm:py-24 bg-[#050505] overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF6A00]/8 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <RevealSection>
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="text-4xl sm:text-5xl block mb-6">🔥</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-4">
            <span className="gradient-text-fire">T&apos;as faim ?</span>
          </h2>
          <p className="text-[#888] text-sm sm:text-base max-w-md mx-auto mb-8 sm:mb-10">
            N&apos;attends pas. Le feu est allumé, le braisé est prêt.
            <br />
            <span className="text-[#F5F5F5] font-medium">Commande maintenant.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+33628327407"
              className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-[#FF6A00] text-[#050505] rounded-full text-base sm:text-lg font-black uppercase tracking-wider cta-pulse hover:bg-[#FFA500] transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,106,0,0.5)] flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Appeler maintenant
            </a>
            <button
              onClick={() => document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 border-2 border-[#FF6A00]/30 text-[#FF6A00] rounded-full text-base sm:text-lg font-bold uppercase tracking-wider hover:bg-[#FF6A00] hover:text-[#050505] transition-all duration-300"
            >
              <Flame size={20} className="inline mr-2" />
              Commander en ligne
            </button>
          </div>

          {/* Social proof */}
          <div className="mt-8 flex items-center justify-center gap-1 text-[#FFA500]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill="currentColor" />
            ))}
            <span className="ml-2 text-xs sm:text-sm text-[#888]">
              4.9/5 — 500+ commandes satisfaites
            </span>
          </div>
        </RevealSection>
      </div>
    </section>
  )
}

/* ============================================
   FOOTER
   ============================================ */

function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="text-center sm:text-left">
            <span className="text-2xl font-black tracking-tighter gradient-text-fire">
              LE Z
            </span>
            <p className="text-xs text-[#555] mt-1">
              Burgers Braisé — Orléans
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com/lez.burger"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#555] hover:text-[#FF6A00] transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="tel:+33628327407"
              className="text-[#555] hover:text-[#FF6A00] transition-colors"
              aria-label="Téléphone"
            >
              <Phone size={20} />
            </a>
            <a
              href="https://maps.google.com/?q=Orl%C3%A9ans,+France"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#555] hover:text-[#FF6A00] transition-colors"
              aria-label="Localisation"
            >
              <MapPin size={20} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-[#333] text-center sm:text-right">
            © {new Date().getFullYear()} Le Z. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ============================================
   FLOATING ACTION BUTTONS
   ============================================ */

function FloatingButtons() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 400)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fab-container"
        >
          {/* Phone Button */}
          <a
            href="tel:+33628327407"
            className="flex items-center justify-center w-14 h-14 rounded-full bg-[#FF6A00] text-[#050505] shadow-lg shadow-[#FF6A00]/30 cta-pulse-phone hover:bg-[#FFA500] transition-all duration-300"
            aria-label="Appeler Le Z"
          >
            <Phone size={22} />
          </a>
          {/* Order Button */}
          <button
            onClick={() => document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 pl-5 pr-6 py-3 rounded-full bg-[#111] border border-[#FF6A00]/30 text-[#FF6A00] font-bold text-sm uppercase tracking-wider hover:bg-[#FF6A00]/10 hover:border-[#FF6A00]/50 transition-all duration-300"
          >
            <Flame size={18} />
            <span className="hidden sm:inline">Commander</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ============================================
   MAIN PAGE
   ============================================ */

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F5] overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <OrderCTASection />
      <MenuSection />
      <DeliverySection />
      <StorySection />
      <GallerySection />
      <LocationSection />
      <FinalCTASection />
      <Footer />
      <FloatingButtons />
    </div>
  )
}
