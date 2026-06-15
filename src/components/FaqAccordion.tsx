import { useState } from 'react'
import { FAQ } from '../data/faq'
import { ChevronDown } from './Icons'

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {FAQ.map((item, i) => {
        const isOpen = open === i
        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-3xl border-2 bg-white transition-all duration-150 ${
              isOpen ? 'border-ink shadow-pop' : 'border-ink/10'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-display text-lg font-bold text-ink">{item.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-grape transition-transform ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-6 leading-relaxed text-ink/70">{item.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
