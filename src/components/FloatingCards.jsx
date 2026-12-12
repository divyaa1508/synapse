import StarIcon from './StarIcon'
import { CARDS } from '../data/cards'

const WITH_ORB = ['purple', 'green', 'teal', 'blue']

export function Card({ card, cardRef, className = '' }) {
  return (
    <article ref={cardRef} className={`scard scard--${card.theme} ${className}`} data-card={card.id}>
      <span className="scard__shine" />

      {card.theme === 'live' && (
        <>
          <span className="scard__orb scard__orb--white" />
          <span className="scard__orb scard__orb--magenta" />
        </>
      )}
      {WITH_ORB.includes(card.theme) && <span className="scard__orb" />}
      {card.theme === 'chrome' && <StarIcon size={54} className="scard__star" />}

      <header className="scard__head">
        <span className="scard__tag">
          {card.theme === 'live' && <StarIcon size={9} />}
          {card.tag}
        </span>
        {card.theme === 'live' ? (
          <span className="scard__tag scard__tag--live"><b /> LIVE</span>
        ) : (
          <span className="scard__domain">{card.domain}</span>
        )}
      </header>

      {card.theme === 'live' ? (
        <>
          <div className="scard__mid">
            <div className="scard__input"><span>Summarise the thread</span><i>→</i></div>
            <div className="scard__bars"><i /><i /><i /><i /><i /></div>
          </div>
          <footer className="scard__foot">
            <h3>Context assembled</h3>
            <p>Context assembled in 42 ms</p>
          </footer>
        </>
      ) : card.title ? (
        <footer className="scard__foot">
          <h3>{card.title}</h3>
          <p>{card.text}</p>
        </footer>
      ) : (
        <footer />
      )}
    </article>
  )
}

export default function FloatingCards({ registerRef }) {
  return (
    <div className="stage__cards">
      {CARDS.map((c, i) => (
        <Card key={c.id} card={c} cardRef={(el) => registerRef(el, i)} />
      ))}
    </div>
  )
}