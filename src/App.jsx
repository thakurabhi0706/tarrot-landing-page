
import {
  Moon, Star, Sparkles, MessageCircle,
  ArrowRight, Sun, Eye, Heart, Menu, X
} from 'lucide-react'
import { useState } from 'react'

import { FaInstagram } from 'react-icons/fa'

const WHATSAPP = 'https://wa.me/8621008909'
const INSTAGRAM = 'https://instagram.com/aphroditeandamethyst_1111'

const services = [
  {
    number: '01',
    title: 'Love & Relationships',
    description: 'Explore emotional connections, relationship patterns and matters of the heart.',
    icon: Heart,
    price: '₹499',
  },
  {
    number: '02',
    title: 'Career & Purpose',
    description: 'Find clarity around career choices, opportunities and your personal journey.',
    icon: Sun,
    price: '₹599',
  },
  {
    number: '03',
    title: 'General Reading',
    description: 'A deeper look into your present energy, challenges and possible directions.',
    icon: Eye,
    price: '₹399',
  },
]


const tarotDeck = [
  {
    name: 'The Star',
    number: 'XVII',
    keywords: 'Hope · Inspiration · Renewal',
    meaning: 'A beautiful period of healing and renewed hope may be unfolding. Trust your journey and allow yourself to believe in new possibilities.',
  },
  {
    name: 'The Moon',
    number: 'XVIII',
    keywords: 'Intuition · Mystery · Reflection',
    meaning: 'Not everything is clear right now, and that is okay. Listen to your intuition, take your time, and look beyond what appears on the surface.',
  },
  {
    name: 'The Sun',
    number: 'XIX',
    keywords: 'Joy · Success · Positivity',
    meaning: 'A reminder to embrace happiness and confidence. Let your energy shine and make room for the opportunities coming your way.',
  },
  {
    name: 'The Lovers',
    number: 'VI',
    keywords: 'Love · Connection · Choices',
    meaning: 'Pay attention to the connections in your life. Choose with honesty and let your decisions reflect what truly matters to you.',
  },
  {
    name: 'The Hermit',
    number: 'IX',
    keywords: 'Wisdom · Solitude · Discovery',
    meaning: 'Sometimes the answers you seek are found within. Take a little time for yourself and reconnect with your inner voice.',
  },
  {
    name: 'The Magician',
    number: 'I',
    keywords: 'Manifestation · Power · Action',
    meaning: 'You may already have more resources and abilities than you realize. Believe in your potential and take the first step.',
  },
]



function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)


const [cards, setCards] = useState(() =>
  [...tarotDeck].sort(() => Math.random() - 0.5).slice(0, 3)
)

const [selectedCard, setSelectedCard] = useState(null)

const drawAgain = () => {
  setCards(
    [...tarotDeck].sort(() => Math.random() - 0.5).slice(0, 3)
  )
  setSelectedCard(null)
}


  return (
    <div className="min-h-screen overflow-hidden bg-[#100b19] text-[#f4e9d8]">

      {/* NAVBAR */}
      <nav className="relative z-20 border-b border-[#c6a76b]/15 bg-[#100b19]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="#" className="cinzel flex items-center gap-3 text-lg tracking-[0.18em]">
            <Moon className="text-[#c6a76b]" size={23} />
            <span>APHRODITE AND AMETHYST</span>
          </a>

          <div className="hidden items-center gap-9 text-sm text-[#c5b9ad] md:flex">
            <a href="#home" className="transition hover:text-[#d6b979]">Home</a>
            <a href="#about" className="transition hover:text-[#d6b979]">About</a>
            <a href="#readings" className="transition hover:text-[#d6b979]">Readings</a>
            <a href="#daily-reading" className="transition hover:text-[#d6b979]">
  Tarot Game
</a>
            <a href="#contact" className="transition hover:text-[#d6b979]">Contact</a>
          </div>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="hidden border border-[#c6a76b]/60 px-5 py-2.5 text-xs tracking-widest text-[#d6b979] transition hover:bg-[#c6a76b] hover:text-[#100b19] md:block"
          >
            BOOK A READING
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[#d6b979] md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-5 border-t border-[#c6a76b]/15 px-6 py-6 text-sm md:hidden">
            {['Home', 'About', 'Readings', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
                {item}
              </a>
            ))}
            <a href={WHATSAPP} target="_blank" rel="noreferrer" onClick={closeMenu}>
              Book a reading
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="relative flex min-h-[690px] items-center">

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(100,56,112,0.27),transparent_55%)]" />

        <div className="absolute right-[12%] top-24 text-[#c6a76b]/30">
          <Star size={17} />
        </div>
        <div className="absolute left-[9%] top-44 text-[#c6a76b]/40">
          <Sparkles size={22} />
        </div>
        <div className="absolute bottom-24 right-[20%] text-[#c6a76b]/30">
          <Star size={12} />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-20 md:grid-cols-2">

          <div className="max-w-2xl">
            <div className="mb-8 flex items-center gap-3 text-xs tracking-[0.35em] text-[#c6a76b]">
              <span className="h-px w-10 bg-[#c6a76b]" />
              DISCOVER WHAT THE UNIVERSE HOLDS
            </div>

            <h1 className="cinzel text-5xl leading-[1.25] sm:text-6xl lg:text-7xl">
              Your journey.
              <br />
              <span className="text-[#c6a76b]">Your answers.</span>
              <br />
              Your universe.
            </h1>

            <p className="mt-8 max-w-lg text-base leading-8 text-[#b9aebd]">
              Sometimes, all we need is a little clarity. Discover the
              wisdom of tarot and explore the possibilities waiting
              within your journey.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#readings"
                className="flex items-center gap-3 bg-[#c6a76b] px-7 py-4 text-xs font-semibold tracking-widest text-[#17101d] transition hover:bg-[#e0c58b]"
              >
                EXPLORE READINGS <ArrowRight size={16} />
              </a>

              <a
                href="#about"
                className="border border-[#c6a76b]/40 px-7 py-4 text-xs tracking-widest text-[#e6d9c8] transition hover:border-[#c6a76b]"
              >
                DISCOVER MORE
              </a>
            </div>
          </div>

          {/* TAROT CARD VISUAL */}
          <div className="relative flex items-center justify-center py-10">
            <div className="absolute h-72 w-72 rounded-full bg-[#80508a]/20 blur-[90px]" />

            <div className="relative flex h-[390px] w-[265px] -rotate-3 flex-col items-center justify-between border border-[#c6a76b]/70 bg-gradient-to-b from-[#30213b] to-[#160e20] p-5 shadow-[0_20px_80px_rgba(0,0,0,0.5)] transition duration-700 hover:rotate-0">

              <div className="absolute inset-2 border border-[#c6a76b]/30" />

              <div className="relative flex w-full justify-between text-[#d6b979]">
                <Star size={15} />
                <span className="cinzel text-xs tracking-[0.3em]">XVII</span>
                <Star size={15} />
              </div>

              <div className="relative flex flex-col items-center">
                <Moon size={85} strokeWidth={0.8} className="text-[#d6b979]" />
                <div className="my-5 flex gap-5 text-[#d6b979]/80">
                  <Star size={19} />
                  <Sparkles size={26} />
                  <Star size={19} />
                </div>
                <div className="cinzel text-4xl tracking-[0.2em] text-[#e3c88c]">
                  XVII
                </div>
              </div>

              <div className="relative text-center">
                <div className="cinzel text-xl tracking-[0.3em] text-[#e3c88c]">
                  THE STAR
                </div>
                <p className="mt-2 text-[9px] tracking-[0.3em] text-[#bba6a9]">
                  HOPE · INSPIRATION · RENEWAL
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* DIVIDER */}
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-5 px-6">
        <span className="h-px flex-1 bg-[#c6a76b]/20" />
        <Sparkles className="text-[#c6a76b]" size={19} />
        <span className="h-px flex-1 bg-[#c6a76b]/20" />
      </div>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid items-center gap-16 md:grid-cols-2">

          <div className="relative flex min-h-[350px] items-center justify-center border border-[#c6a76b]/20 bg-[#1b1225]">
            <div className="absolute inset-5 border border-[#c6a76b]/20" />
            <div className="text-center">
              <Moon size={65} strokeWidth={0.8} className="mx-auto text-[#c6a76b]" />
              <p className="cinzel mt-6 text-3xl text-[#d6b979]">Trust the journey</p>
              <p className="mt-3 text-xs tracking-[0.3em] text-[#b9aebd]">FIND YOUR INNER LIGHT</p>
            </div>
            <Star className="absolute left-12 top-12 text-[#c6a76b]/60" />
            <Sparkles className="absolute bottom-12 right-12 text-[#c6a76b]/60" />
          </div>

          <div>
            <p className="mb-5 text-xs tracking-[0.35em] text-[#c6a76b]">
              A LITTLE ABOUT ME
            </p>
            <h2 className="cinzel text-4xl leading-snug sm:text-5xl">
              Beyond the cards,
              <span className="text-[#c6a76b]"> lies a story.</span>
            </h2>

            <p className="mt-8 leading-8 text-[#b9aebd]">
              Welcome to my little corner of the universe. I believe
              every person has a unique journey, and sometimes tarot
              can offer a fresh perspective on the questions we carry.
            </p>

            <p className="mt-5 leading-8 text-[#b9aebd]">
              Through intuitive readings, I hope to help you pause,
              reflect and reconnect with your own inner wisdom.
              This is a space for self-discovery, clarity and new
              perspectives.
            </p>

            <div className="mt-8 flex items-center gap-3 text-sm italic text-[#d6b979]">
              <span className="h-px w-10 bg-[#c6a76b]" />
              Your journey is uniquely yours.
            </div>
          </div>

        </div>
      </section>


{/* TAROT CARD GAME */}
<section id="daily-reading" className="relative overflow-hidden bg-[#100b19] px-6 py-28">

  <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#80508a]/10 blur-[100px]" />

  <div className="relative mx-auto max-w-6xl text-center">

    <p className="mb-5 text-xs tracking-[0.35em] text-[#c6a76b]">
      A MOMENT WITH THE UNIVERSE
    </p>

    <h2 className="cinzel text-4xl sm:text-5xl">
      A Message From <span className="text-[#c6a76b]">The Universe</span>
    </h2>

    <p className="mx-auto mt-6 max-w-xl leading-8 text-[#b9aebd]">
      Take a deep breath. Think of a question or simply set an intention.
      Choose the card that calls to you and discover its message.
    </p>

    <div className="mt-16 grid grid-cols-3 justify-items-center gap-4 sm:gap-10">

      {cards.map((card, index) => (
        <button
          key={`${card.name}-${index}`}
          onClick={() => setSelectedCard(index)}
          disabled={selectedCard !== null}
          aria-label={`Choose tarot card ${index + 1}`}
          className="group w-full max-w-[210px] cursor-pointer disabled:cursor-default"
        >
          <div style={{ perspective: '1000px' }} className="w-full">

            <div
              className={`relative aspect-[2/3] w-full transition-transform duration-700 [transform-style:preserve-3d] ${
                selectedCard === index ? '[transform:rotateY(180deg)]' :
                selectedCard !== null ? 'opacity-35' : 'group-hover:-translate-y-3'
              }`}
            >

              {/* CARD BACK */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-between border border-[#c6a76b]/70 bg-gradient-to-br from-[#35223e] to-[#150d20] p-3 shadow-xl [backface-visibility:hidden] sm:p-5"
              >
                <div className="absolute inset-2 border border-[#c6a76b]/30" />

                <Star className="relative text-[#d6b979]" size={19} />

                <div className="relative flex flex-col items-center gap-5 text-[#d6b979]">
                  <Moon size={42} strokeWidth={1} />
                  <Sparkles size={29} />
                  <Star size={17} />
                </div>

                <p className="relative cinzel text-[9px] tracking-[0.2em] text-[#d6b979] sm:text-xs">
                  APHRODITE AND AMETHYST
                </p>
              </div>

              {/* CARD FRONT */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-between border border-[#c6a76b] bg-gradient-to-b from-[#30213b] to-[#160e20] p-3 shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-5"
              >
                <span className="cinzel text-xs tracking-[0.3em] text-[#d6b979]">
                  {card.number}
                </span>

                <div className="flex flex-col items-center gap-5">
                  <Moon size={48} strokeWidth={0.9} className="text-[#d6b979]" />
                  <Sparkles size={27} className="text-[#d6b979]" />
                </div>

                <p className="cinzel text-center text-xs tracking-wider text-[#e3c88c] sm:text-sm">
                  {card.name}
                </p>
              </div>

            </div>
          </div>
        </button>
      ))}

    </div>

    <p className="mt-9 text-xs tracking-[0.2em] text-[#a99eae]">
      {selectedCard === null
        ? 'CHOOSE ONE CARD TO REVEAL YOUR MESSAGE'
        : 'YOUR CARD HAS BEEN REVEALED'}
    </p>

    {/* READING RESULT */}
    {selectedCard !== null && (
      <div className="mx-auto mt-12 max-w-2xl animate-[fadeIn_0.8s_ease-out] border border-[#c6a76b]/30 bg-[#1b1225] p-8 sm:p-12">

        <Sparkles className="mx-auto mb-5 text-[#c6a76b]" size={27} />

        <p className="text-xs tracking-[0.3em] text-[#c6a76b]">
          YOUR CARD REVEALED
        </p>

        <h3 className="cinzel mt-5 text-3xl text-[#e3c88c]">
          {cards[selectedCard].name}
        </h3>

        <p className="mt-3 text-xs tracking-widest text-[#b9aebd]">
          {cards[selectedCard].keywords}
        </p>

        <div className="mx-auto my-7 h-px w-20 bg-[#c6a76b]/50" />

        <p className="leading-8 text-[#d0c3d0]">
          {cards[selectedCard].meaning}
        </p>

        <button
          onClick={drawAgain}
          className="mt-9 border border-[#c6a76b]/60 px-7 py-3 text-xs tracking-widest text-[#d6b979] transition hover:bg-[#c6a76b] hover:text-[#100b19]"
        >
          DRAW ANOTHER CARD
        </button>
      </div>
    )}

  </div>
</section>


      {/* SERVICES */}
      <section id="readings" className="bg-[#171020] py-28">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-16 text-center">
            <p className="mb-5 text-xs tracking-[0.35em] text-[#c6a76b]">
              WHAT THE CARDS CAN EXPLORE
            </p>
            <h2 className="cinzel text-4xl sm:text-5xl">
              Choose Your <span className="text-[#c6a76b]">Reading</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-[#b9aebd]">
              Every question deserves attention. Choose a reading
              that resonates with where you are in life.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <div
                  key={service.number}
                  className="group border border-[#c6a76b]/20 bg-[#100b19] p-9 transition duration-500 hover:-translate-y-2 hover:border-[#c6a76b]/70"
                >
                  <div className="flex items-center justify-between">
                    <span className="cinzel text-sm text-[#c6a76b]/60">
                      {service.number}
                    </span>
                    <Icon className="text-[#c6a76b]" size={27} strokeWidth={1.2} />
                  </div>

                  <h3 className="cinzel mt-10 text-xl text-[#e8d8bd]">
                    {service.title}
                  </h3>

                  <p className="mt-5 min-h-20 text-sm leading-7 text-[#a99eae]">
                    {service.description}
                  </p>

                  <div className="mt-9 flex items-center justify-between border-t border-[#c6a76b]/20 pt-6">
                    <span className="cinzel text-xl text-[#d6b979]">
                      {service.price}
                    </span>
                    <a
                      href={WHATSAPP}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-xs tracking-widest text-[#d6b979] transition group-hover:gap-3"
                    >
                      BOOK NOW <ArrowRight size={15} />
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
          <p className="mt-8 text-center text-xs text-[#887d8b]">
            
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="mb-5 text-xs tracking-[0.35em] text-[#c6a76b]">
            YOUR EXPERIENCE
          </p>
          <h2 className="cinzel text-4xl">
            Three Steps to <span className="text-[#c6a76b]">Clarity</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-12 text-center md:grid-cols-3">
          {[
            ['01', 'Choose Your Reading', 'Select the reading that best matches your questions and intentions.'],
            ['02', 'Connect & Reflect', 'Share your questions and connect through your preferred platform.'],
            ['03', 'Receive Your Reading', 'Explore the interpretation and take time to reflect on its message.'],
          ].map(([number, title, description]) => (
            <div key={number}>
              <div className="cinzel mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#c6a76b]/50 text-xl text-[#d6b979]">
                {number}
              </div>
              <h3 className="cinzel mt-7 text-lg">{title}</h3>
              <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-[#a99eae]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative overflow-hidden border-y border-[#c6a76b]/20 bg-[#1b1225] px-6 py-28 text-center">
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#80508a]/15 blur-[100px]" />

        <div className="relative mx-auto max-w-2xl">
          <Sparkles className="mx-auto mb-7 text-[#c6a76b]" size={30} />
          <p className="mb-5 text-xs tracking-[0.35em] text-[#c6a76b]">
            YOUR NEXT CHAPTER AWAITS
          </p>

          <h2 className="cinzel text-4xl leading-tight sm:text-5xl">
            Ready to discover
            <span className="block text-[#c6a76b]">what lies ahead?</span>
          </h2>

          <p className="mx-auto mt-7 max-w-lg leading-8 text-[#b9aebd]">
            Take a moment for yourself. Let's explore your questions
            and begin your journey towards clarity.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 bg-[#c6a76b] px-7 py-4 text-xs font-semibold tracking-widest text-[#100b19] transition hover:bg-[#e0c58b]"
            >
              <MessageCircle size={17} /> WHATSAPP
            </a>

            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 border border-[#c6a76b]/50 px-7 py-4 text-xs tracking-widest text-[#e6d9c8] transition hover:bg-[#c6a76b]/10"
            >
              <FaInstagram size={17} /> INSTAGRAM
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-9">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div className="cinzel flex items-center gap-3 text-sm tracking-widest">
            <Moon size={19} className="text-[#c6a76b]" />
            APHRODITE AND AMETHYST
          </div>

          <p className="text-xs text-[#887d8b]">
            © {new Date().getFullYear()} APHRODITE AND AMETHYST. All rights reserved.
          </p>

          <div className="flex gap-5 text-[#c6a76b]">
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram size={18} />
            </a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default App
