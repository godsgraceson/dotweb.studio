import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { whatsappUrl } from '../content'

export function WhatsAppIcon({ size = 20 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2a9.85 9.85 0 0 0-8.53 14.78L2.1 22l5.35-1.4A9.86 9.86 0 1 0 12.04 2Zm0 18.05a8.15 8.15 0 0 1-4.16-1.14l-.3-.18-3.18.83.85-3.1-.2-.32a8.19 8.19 0 1 1 6.99 3.91Zm4.49-6.13c-.25-.12-1.46-.72-1.68-.8-.23-.08-.4-.12-.56.13s-.64.8-.78.97c-.15.16-.29.18-.54.06-.24-.12-1.04-.39-1.99-1.23-.73-.65-1.23-1.46-1.37-1.71-.15-.25-.02-.38.1-.5.12-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.06s.89 2.39 1.01 2.55c.13.17 1.75 2.68 4.23 3.75.59.26 1.05.41 1.41.52.6.19 1.14.16 1.57.1.48-.08 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.47-.28Z" />
    </svg>
  )
}

export function Brand() {
  const images = `${import.meta.env.BASE_URL}images/`

  return (
    <a className="brand" href="#home" aria-label="Dotweb Studio home">
      <img className="brand-mark" src={`${images}dotweb-mark.webp`} alt="" width="368" height="344" />
      <img className="brand-wordmark" src={`${images}dotweb-wordmark.webp`} alt="" width="360" height="121" />
    </a>
  )
}

export function WhatsAppLink({ children, message, className = '', label }) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={label}
    >
      {children}
    </a>
  )
}

export function EnquiryButton({ children, message, className = '', compact = false }) {
  return (
    <WhatsAppLink className={`button button-primary ${className}`} message={message}>
      <WhatsAppIcon size={compact ? 17 : 19} />
      <span>{children}<span className="sr-only"> on WhatsApp</span></span>
      {!compact && <ArrowUpRight size={17} className="button-arrow" aria-hidden="true" />}
    </WhatsAppLink>
  )
}

export function SectionHeading({ label, id, children, description }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow"><span />{label}</p>
        <h2 id={id}>{children}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

export function ServicesLink() {
  return (
    <a className="button button-secondary" href="#services">
      Explore solutions <ArrowDown size={16} aria-hidden="true" />
    </a>
  )
}
