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
        <p>I hid your name in the petals. It felt right, because you have a way of turning up in the little things.</p>
        <p>A song comes on and I want to send it to you. Something makes me laugh and I wish I could hear you laughing too.</p>
        <p>My favorite part of making this flower was imagining your smile when it opened.</p>
        <p className="signature">I love you, Lynn.</p>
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
