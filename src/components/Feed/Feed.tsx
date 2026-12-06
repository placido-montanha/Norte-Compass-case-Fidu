import type { FeedKind } from '../../content/story'
import s from './Feed.module.css'

// the same phone, a feed that ages. All drawn in CSS, no real faces.
type Card = { kicker: string; big: string; rows?: string[]; stamp?: string; buttons?: [string, string] }
const content: Record<FeedKind, { tag: string; line: string; notes?: string[]; card?: Card }> = {
  influencer: { tag: '@marina.indica', line: 'you guys NEED this' },
  extension: {
    tag: 'why am I seeing this?', line: 'the extension shows the signals',
    card: { kicker: 'ad · Corre+ sneakers', big: 'R$ 499', rows: ['you are 21', 'you live in Rio', 'you searched “sneakers” 3 times'] },
  },
  refund: {
    tag: 'claim opened', line: 'refund approved',
    card: { kicker: 'Claim · Feb 12', big: 'R$ 142 back', rows: ['headphones “30-hour battery”', '214 reports: lasts 6 hours', 'refund approved'] },
  },
  cold: {
    tag: 'ad hidden', line: 'hidden by Shield',
    card: { kicker: 'Lojas Vértice · ad', big: 'Final clearance', stamp: 'hidden by Shield' },
  },
  endless: { tag: 'made for you', line: 'keep scrolling' },
  bank: {
    tag: 'Banco Aurora', line: 'Fidu included in your account',
    card: { kicker: 'Banco Aurora', big: 'Fidu on', rows: ['Shield: on', 'Pocket: on', 'at no cost to you'] },
  },
  agents: { tag: 'your agent', line: 'buying...', notes: ['Order confirmed: air fryer', 'Order confirmed: air fryer', 'Order confirmed: air fryer', 'Order confirmed: air fryer', 'Order confirmed: air fryer'] },
  rule: {
    tag: 'agent limit', line: 'audit log on',
    card: { kicker: 'Guard · your agent', big: 'R$ 300 per week', rows: ['verified stores only', 'asks for confirmation above R$ 150', 'audit log: on'] },
  },
  abroad: {
    tag: 'for you', line: 'New York · beta',
    card: { kicker: 'Fidu · Shield', big: 'Decide tomorrow?', rows: ['Ad: “Only 3 pairs left in your size.”', 'In stock: 212 pairs in his size.'], buttons: ['Decide tomorrow', 'Buy anyway'] },
  },
  pause: {
    tag: 'Fidu', line: '02:07 · video 41',
    card: { kicker: 'Fidu · Shield', big: 'Decide tomorrow?', rows: ['Ad: “Only 2 left.”', 'In stock: 312.'], buttons: ['Decide tomorrow', 'Buy anyway'] },
  },
}

export default function Feed({ kind, compact }: { kind: FeedKind; compact?: boolean }) {
  const { tag, line, notes, card } = content[kind]
  return (
    <div className={`${s.phone} ${compact ? s.compact : ''}`} aria-hidden="true">
      <div className={`${s.screen} ${s[kind]}`} key={kind}>
        <div className={s.video}>{kind === 'influencer' && <i className={s.person} />}</div>
        {notes && (
          <ul className={s.notes}>
            {notes.map((n, i) => <li key={i} style={{ animationDelay: `${i * 0.35}s` }}>{n}</li>)}
          </ul>
        )}
        {card && (
          <div className={s.card}>
            <p className={s.kicker}>{card.kicker}</p>
            <p className={s.big}>{card.big}</p>
            {card.rows?.map((r) => <p key={r} className={s.row}>{r}</p>)}
            {card.stamp && <p className={s.stamp}>{card.stamp}</p>}
            {card.buttons && (
              <div className={s.buttons}><span>{card.buttons[0]}</span><span>{card.buttons[1]}</span></div>
            )}
          </div>
        )}
        <p className={s.tag}>{tag}</p>
        <p className={s.line}>{line}</p>
      </div>
    </div>
  )
}
