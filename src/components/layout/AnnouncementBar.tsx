'use client'

import { useEffect, useState } from 'react'

const MESSAGES = [
  '✦ Nationwide delivery. Fee confirmed on WhatsApp',
  '✦ Genuine Green Earth, Prestige & Vono mattresses',
  '✦ Visit our showroom in Ogun State or order online',
]

export function AnnouncementBar() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((current) => (current + 1) % MESSAGES.length), 4000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="overflow-hidden bg-deep-espresso py-2.5 text-center text-[11px] font-medium uppercase tracking-widest text-cloud-dancer">
      <div key={index} className="inline-flex animate-fade-in items-center gap-2">
        {MESSAGES[index]}
      </div>
    </div>
  )
}
