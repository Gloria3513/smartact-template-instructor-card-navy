import content from '../content.json'

type ExpertiseItem = { label: string; desc: string }
type Contact = { email: string; phone: string; instagram: string; blog: string }
type Content = {
  name: string
  title: string
  tagline: string
  about: string
  expertise: ExpertiseItem[]
  contact: Contact
}

const c = content as Content

export default function Home() {
  const { name, title, tagline, about, expertise, contact } = c

  return (
    <div className="min-h-screen" style={{ fontFamily: 'system-ui, sans-serif' }}>
      {/* Nav */}
      <nav
        className="sticky top-0 z-50 shadow-sm"
        style={{ backgroundColor: 'var(--color-primary)' }}
      >
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <span className="text-white font-bold text-lg">{name}</span>
          <a
            href="#contact"
            className="px-4 py-1.5 rounded-full text-sm font-semibold transition-opacity hover:opacity-80"
            style={{ backgroundColor: 'var(--color-accent)', color: '#fff' }}
          >
            연락하기
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section
        className="py-24 px-4"
        style={{ backgroundColor: 'var(--color-primary)' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4 opacity-80"
            style={{ color: 'var(--color-accent)' }}
          >
            {title}
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">{name}</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            {tagline}
          </p>
        </div>
      </section>

      {/* About */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-2xl font-bold mb-6"
            style={{ color: 'var(--color-primary)' }}
          >
            소개
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">{about}</p>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-16 px-4" style={{ backgroundColor: '#f9fafb' }}>
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-2xl font-bold mb-8"
            style={{ color: 'var(--color-primary)' }}
          >
            전문 분야
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {expertise.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <div
                  className="w-10 h-10 rounded-full mb-4"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                />
                <h3
                  className="font-bold text-lg mb-2"
                  style={{ color: 'var(--color-primary)' }}
                >
                  {item.label}
                </h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-2xl font-bold mb-8"
            style={{ color: 'var(--color-primary)' }}
          >
            연락처
          </h2>
          <div className="flex flex-col gap-4">
            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 text-gray-700 hover:underline"
              >
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                >
                  @
                </span>
                {contact.email}
              </a>
            )}
            {contact.phone && (
              <a
                href={`tel:${contact.phone}`}
                className="flex items-center gap-3 text-gray-700 hover:underline"
              >
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                >
                  ☎
                </span>
                {contact.phone}
              </a>
            )}
            {contact.instagram && (
              <a
                href={`https://instagram.com/${contact.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-700 hover:underline"
              >
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                >
                  IG
                </span>
                @{contact.instagram}
              </a>
            )}
            {contact.blog && (
              <a
                href={contact.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-700 hover:underline"
              >
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                >
                  B
                </span>
                블로그
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-8 px-4 text-center"
        style={{ backgroundColor: 'var(--color-primary)' }}
      >
        <p className="text-white/60 text-sm">
          &copy; {new Date().getFullYear()} {name}. All rights reserved.
        </p>
        <p className="text-white/40 text-xs mt-1">
          Powered by{' '}
          <a
            href="https://smartact.kr"
            className="underline hover:text-white/60"
            target="_blank"
            rel="noopener noreferrer"
          >
            스마택트
          </a>
        </p>
      </footer>
    </div>
  )
}
