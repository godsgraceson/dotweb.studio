import { useEffect, useState } from 'react'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { services, whatsappNumber, whatsappUrl } from '../content'
import { WhatsAppLink } from './ui'

// The studio's hosted scheduling page can be supplied at build time.
const calendarUrl = import.meta.env.VITE_BOOKING_URL?.trim()
const hasCalendar = calendarUrl && URL.canParse(calendarUrl) && new URL(calendarUrl).protocol === 'https:'

function localMinute(date) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
}

export function QuoteSection({ service, onServiceChange }) {
  const [minTime, setMinTime] = useState('')
  const [zone, setZone] = useState('')
  useEffect(() => {
    setMinTime(localMinute(new Date()))
    setZone(Intl.DateTimeFormat().resolvedOptions().timeZone)
  }, [])

  function requestMeeting(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const preferred = new Date(data.get('meeting'))
    if (preferred <= new Date()) {
      form.elements.meeting.setCustomValidity('Choose a future meeting time.')
      form.elements.meeting.reportValidity()
      return
    }
    const time = new Intl.DateTimeFormat('en-GB', {
      dateStyle: 'full', timeStyle: 'short', timeZone: zone || undefined,
    }).format(preferred)
    const brief = data.get('brief').trim()
    const text = [
      'Hi Dotweb Studio! I’d like a free quote and a project meeting.',
      'Name: ' + data.get('name').trim(),
      'Solution: ' + service,
      'Preferred meeting: ' + time + ' (' + (zone || 'local time') + ')',
      brief && 'Project: ' + brief,
      'Please confirm a time with me.',
    ].filter(Boolean).join('\n')
    window.location.assign(whatsappUrl(text))
  }

  return (
    <section id="contact" className="section quote-section" aria-labelledby="contact-title">
      <div className="container quote-layout">
        <div className="quote-intro">
          <p className="eyebrow"><span /> Free project quote</p>
          <h2 id="contact-title">What would you<br /> like to <em>build?</em></h2>
          <p>Tell us what you have in mind. We’ll use the meeting to understand the work, discuss options and scope your quote.</p>
          {hasCalendar && <div><a className="button button-primary" href={calendarUrl} target="_blank" rel="noopener noreferrer"><CalendarDays size={17} /> Book a meeting</a></div>}
          <WhatsAppLink className="quote-direct">Message us directly <ArrowUpRight size={15} /><span className="sr-only"> on WhatsApp at {whatsappNumber}</span></WhatsAppLink>
        </div>
        <form className="quote-form" onSubmit={requestMeeting}>
          <h3><CalendarDays size={21} /> Request a meeting</h3>
          <div className="quote-fields">
            <label>Your name<input name="name" autoComplete="name" required maxLength="80" pattern=".*\S.*" /></label>
            <div className="quote-field"><label htmlFor="quote-solution">Solution</label><select id="quote-solution" name="solution" value={service} onChange={event => onServiceChange(event.target.value)}>
              <option>Help me choose</option>
              {services.map(item => <option key={item.title}>{item.title}</option>)}
            </select></div>
            <label className="full">Preferred date and time<input type="datetime-local" required name="meeting" min={minTime || undefined} onInput={event => event.target.setCustomValidity('')} onFocus={() => setMinTime(localMinute(new Date()))} /><small>Your local time{zone && ' · ' + zone.replaceAll('_', ' ')}</small></label>
            <label className="full">Project details (optional)<textarea name="brief" rows="2" maxLength="600" placeholder="What would you like to improve?" /></label>
          </div>
          <button className="button button-primary" type="submit">Continue to WhatsApp <ArrowUpRight size={17} /></button>
          <p>Send the prepared request in WhatsApp. We’ll reply there to confirm your meeting time.</p>
        </form>
      </div>
    </section>
  )
}
