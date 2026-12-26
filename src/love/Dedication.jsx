import { useRef } from 'react'

export const recipient = 'Lynn Boulos'

function Letter({ dialog }) {
  return (
    <dialog ref={dialog} aria-labelledby="letter-heading"
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close() }}>
      <article className="letter">
        <form method="dialog">
          <button className="close" aria-label="Close letter">
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 4l12 12M4 16L16 4" />
            </svg>
          </button>
        </form>
        <h2 id="letter-heading">My Lynn,</h2>
        <p>All these days you’ve been sick, I’ve just wanted to give you the biggest hug and stay with you till you feel better.</p>
        <p>Even when I can’t see you, I still think about you every single day. And somehow I keep loving you and missing you more and more.</p>
        <p>I love you from the bottom of my heart, my one and only cutie monkey pie.</p>
        <p className="signature">You are my everything.</p>
        <svg className="ink-heart" viewBox="0 0 130 55" aria-hidden="true">
          <path d="M4 45Q23 45 48 38C86 28 101 -4 81 7Q68 14 60 29C66 0 40 3 51 23Q58 37 72 46Q85 39 126 40" />
        </svg>
      </article>
    </dialog>
  )
}

export default function Dedication({ onReplay }) {
  const dialog = useRef(null)
  return (
    <>
      <section className="dedication" aria-label="Dedication" aria-live="polite">
        <p>
          <span>117 languages.</span>{' '}
          <span>Thousands of I love yous.</span>{' '}
          <span>But only one person I mean them for.</span>
        </p>
        <h1>{recipient} <span>♡</span></h1>
        <button className="open-letter" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
          <svg width="21" height="18" viewBox="0 0 22 18" aria-hidden="true">
            <rect x="1" y="2" width="20" height="14" rx="2" />
            <path d="M2 4l9 7 9-7M2 15l6-6m6 0 6 6" />
          </svg>
          Open my letter
        </button>
      </section>
      <button className="replay" onClick={onReplay} aria-label="Replay the bloom" title="Replay the bloom (R)">
        <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 4v6h6M3.6 9A9 9 0 1 1 4 16" />
        </svg>
      </button>
      <Letter dialog={dialog} />
    </>
  )
}
