import { useState, useEffect, useCallback } from 'react'

// Swap these out for the real photos later. Drop files in public/photos/
// and update src (any extension is fine: .jpg, .png, .webp).
const PHOTOS = [
  { src: '/photos/1.svg' },
  { src: '/photos/2.svg' },
  { src: '/photos/3.svg' },
  { src: '/photos/4.svg' },
  { src: '/photos/5.svg' },
  { src: '/photos/6.svg' },
]

export default function App() {
  const [openIndex, setOpenIndex] = useState(null)
  const isOpen = openIndex !== null

  const close = useCallback(() => setOpenIndex(null), [])
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i - 1 + PHOTOS.length) % PHOTOS.length)),
    [],
  )
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % PHOTOS.length)),
    [],
  )

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, close, prev, next])

  return (
    <div className="page">
      <header className="header">
        <h1>Chonky Noah</h1>
        <p>pick a number</p>
      </header>

      <div className="grid">
        {PHOTOS.map((_, i) => (
          <button
            key={i}
            className="tile"
            onClick={() => setOpenIndex(i)}
            aria-label={`Open photo ${i + 1}`}
          >
            <span>{i + 1}</span>
          </button>
        ))}
      </div>

      {isOpen && (
        <div className="modal" onClick={close}>
          <button className="close" onClick={close} aria-label="Close">
            &times;
          </button>

          <button
            className="nav nav-left"
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            aria-label="Previous"
          >
            &#8249;
          </button>

          <figure className="modal-inner" onClick={(e) => e.stopPropagation()}>
            <img key={openIndex} src={PHOTOS[openIndex].src} alt={`Photo ${openIndex + 1}`} />
            <figcaption>{openIndex + 1}</figcaption>
          </figure>

          <button
            className="nav nav-right"
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            aria-label="Next"
          >
            &#8250;
          </button>
        </div>
      )}
    </div>
  )
}
