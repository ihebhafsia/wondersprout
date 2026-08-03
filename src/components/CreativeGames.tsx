import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { Check, Hand, Palette, Puzzle, RotateCcw, Sparkles, Star, X } from 'lucide-react'
import { PipMascot } from './PipMascot'

export type CreativeGameId = 'trace' | 'coloring' | 'memory' | 'puzzle'

export const creativeGames: Array<{
  id: CreativeGameId
  title: string
  description: string
  emoji: string
  color: string
  pale: string
}> = [
  { id: 'trace', title: 'Le tracé magique', description: 'Dessine la grande lettre A avec ton doigt.', emoji: '✏️', color: '#5a78d2', pale: '#edf1ff' },
  { id: 'coloring', title: 'Coloriage fleuri', description: 'Choisis tes couleurs et fais fleurir le dessin.', emoji: '🎨', color: '#d95387', pale: '#fff0f5' },
  { id: 'memory', title: 'Mémoire des animaux', description: 'Retrouve les trois paires cachées.', emoji: '🧠', color: '#4b9b67', pale: '#ecf8ee' },
  { id: 'puzzle', title: 'Le puzzle de Pip', description: 'Remets les quatre morceaux du jardin en place.', emoji: '🧩', color: '#e58a38', pale: '#fff3e6' },
]

interface CreativeGameModalProps {
  gameId: CreativeGameId
  onClose: () => void
  onComplete: () => void
}

export function CreativeGameModal({ gameId, onClose, onComplete }: CreativeGameModalProps) {
  const game = creativeGames.find((item) => item.id === gameId)!
  const [finished, setFinished] = useState(false)
  const completedRef = useRef(false)

  const finish = () => {
    if (completedRef.current) return
    completedRef.current = true
    setFinished(true)
    onComplete()
  }

  return (
    <div className="creative-overlay" role="dialog" aria-modal="true" aria-label={game.title}>
      <header className="creative-header">
        <button onClick={onClose} aria-label="Quitter le jeu"><X /></button>
        <div><span>{game.emoji}</span><strong>{game.title}</strong></div>
        <span className="creative-header__reward"><Star fill="currentColor" /> +2</span>
      </header>
      {!finished ? (
        <div className="creative-stage" style={{ '--game': game.color, '--game-pale': game.pale } as React.CSSProperties}>
          {gameId === 'trace' && <TraceGame onWin={finish} />}
          {gameId === 'coloring' && <ColoringGame onWin={finish} />}
          {gameId === 'memory' && <MemoryGame onWin={finish} />}
          {gameId === 'puzzle' && <PuzzleGame onWin={finish} />}
        </div>
      ) : (
        <CreativeCompletion game={game} onClose={onClose} />
      )}
    </div>
  )
}

function GameGuide({ children, icon = '✨' }: { children: string; icon?: string }) {
  return <div className="creative-guide"><span>{icon}</span><strong>{children}</strong></div>
}

const traceStrokes = [
  {
    path: 'M70 270 L160 45',
    points: [[70, 270], [88, 225], [106, 180], [124, 135], [142, 90], [160, 45]],
  },
  {
    path: 'M160 45 L250 270',
    points: [[160, 45], [178, 90], [196, 135], [214, 180], [232, 225], [250, 270]],
  },
  {
    path: 'M110 175 L210 175',
    points: [[110, 175], [130, 175], [150, 175], [170, 175], [190, 175], [210, 175]],
  },
] as const

function TraceGame({ onWin }: { onWin: () => void }) {
  const [strokeIndex, setStrokeIndex] = useState(0)
  const [checkpoint, setCheckpoint] = useState(0)
  const [drawing, setDrawing] = useState(false)
  const [trace, setTrace] = useState<Array<[number, number]>>([])
  const [message, setMessage] = useState('Commence sur le point lumineux.')

  useEffect(() => {
    if (checkpoint < traceStrokes[strokeIndex].points.length) return
    if (strokeIndex === traceStrokes.length - 1) {
      setMessage('Superbe lettre A !')
      window.setTimeout(onWin, 450)
    } else {
      setStrokeIndex((current) => current + 1)
      setCheckpoint(0)
      setTrace([])
      setMessage('Très bien ! Continue avec le nouveau point.')
    }
  }, [checkpoint, onWin, strokeIndex])

  const getPoint = (event: PointerEvent<SVGSVGElement>): [number, number] => {
    const rect = event.currentTarget.getBoundingClientRect()
    return [
      ((event.clientX - rect.left) / rect.width) * 320,
      ((event.clientY - rect.top) / rect.height) * 320,
    ]
  }

  const follow = (point: [number, number]) => {
    setTrace((current) => [...current.slice(-180), point])
    const target = traceStrokes[strokeIndex].points[checkpoint]
    if (!target) return
    const distance = Math.hypot(point[0] - target[0], point[1] - target[1])
    if (distance < 40) setCheckpoint((current) => current + 1)
  }

  return (
    <div className="trace-game game-column">
      <GameGuide icon="☝️">Suis les trois chemins avec ton doigt.</GameGuide>
      <div className="trace-board">
        <svg
          viewBox="0 0 320 320"
          aria-label="Zone de tracé de la lettre A"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            setDrawing(true)
            follow(getPoint(event))
          }}
          onPointerMove={(event) => drawing && follow(getPoint(event))}
          onPointerUp={() => setDrawing(false)}
          onPointerCancel={() => setDrawing(false)}
        >
          {traceStrokes.map((stroke, index) => (
            <path key={stroke.path} d={stroke.path} className={`trace-guide-path ${index < strokeIndex ? 'is-complete' : ''} ${index === strokeIndex ? 'is-current' : ''}`} />
          ))}
          {trace.length > 1 && <polyline className="trace-user-line" points={trace.map((point) => point.join(',')).join(' ')} />}
          {checkpoint < traceStrokes[strokeIndex].points.length && (
            <circle className="trace-target" cx={traceStrokes[strokeIndex].points[checkpoint][0]} cy={traceStrokes[strokeIndex].points[checkpoint][1]} r="15" />
          )}
        </svg>
        <div className="trace-steps" aria-label={`Trait ${strokeIndex + 1} sur 3`}>
          {[0, 1, 2].map((step) => <span className={step < strokeIndex ? 'is-done' : step === strokeIndex ? 'is-current' : ''} key={step}>{step < strokeIndex ? <Check /> : step + 1}</span>)}
        </div>
      </div>
      <p className="creative-message" aria-live="polite">{message}</p>
    </div>
  )
}

const coloringRegions = ['petale-1', 'petale-2', 'petale-3', 'petale-4', 'petale-5', 'coeur', 'pot']
const palette = ['#ef5d6b', '#f5c347', '#5bbf72', '#5b95e8', '#a771db']

function ColoringGame({ onWin }: { onWin: () => void }) {
  const [selectedColor, setSelectedColor] = useState(palette[0])
  const [regions, setRegions] = useState<Record<string, string>>({})

  const colorRegion = (id: string) => {
    setRegions((current) => {
      const next = { ...current, [id]: selectedColor }
      if (coloringRegions.every((region) => next[region])) window.setTimeout(onWin, 450)
      return next
    })
  }

  const keyColor = (event: KeyboardEvent<SVGElement>, id: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      colorRegion(id)
    }
  }

  return (
    <div className="coloring-game game-column">
      <GameGuide icon="🎨">Choisis une couleur, puis touche chaque partie.</GameGuide>
      <div className="coloring-layout">
        <div className="color-palette" aria-label="Palette de couleurs">
          {palette.map((color, index) => <button key={color} className={selectedColor === color ? 'is-selected' : ''} style={{ backgroundColor: color }} onClick={() => setSelectedColor(color)} aria-label={`Couleur ${['rouge', 'jaune', 'verte', 'bleue', 'violette'][index]}`}><Check /></button>)}
        </div>
        <svg className="flower-coloring" viewBox="0 0 360 390" aria-label="Fleur à colorier">
          <rect x="20" y="20" width="320" height="350" rx="45" fill="#eaf7fb" />
          <path d="M180 210v100" stroke="#4b9b5c" strokeWidth="14" strokeLinecap="round" />
          <path d="M178 260c-43-32-71-13-75 22 39 9 65-1 75-22ZM182 280c42-32 70-13 74 22-39 9-64-1-74-22Z" fill="#73c67d" />
          <g role="button" tabIndex={0} aria-label="Pétale 1" onClick={() => colorRegion('petale-1')} onKeyDown={(event) => keyColor(event, 'petale-1')}><ellipse cx="180" cy="105" rx="42" ry="62" fill={regions['petale-1'] ?? '#fff'} /></g>
          <g role="button" tabIndex={0} aria-label="Pétale 2" onClick={() => colorRegion('petale-2')} onKeyDown={(event) => keyColor(event, 'petale-2')}><ellipse cx="241" cy="149" rx="42" ry="62" transform="rotate(72 241 149)" fill={regions['petale-2'] ?? '#fff'} /></g>
          <g role="button" tabIndex={0} aria-label="Pétale 3" onClick={() => colorRegion('petale-3')} onKeyDown={(event) => keyColor(event, 'petale-3')}><ellipse cx="217" cy="220" rx="42" ry="62" transform="rotate(144 217 220)" fill={regions['petale-3'] ?? '#fff'} /></g>
          <g role="button" tabIndex={0} aria-label="Pétale 4" onClick={() => colorRegion('petale-4')} onKeyDown={(event) => keyColor(event, 'petale-4')}><ellipse cx="143" cy="220" rx="42" ry="62" transform="rotate(216 143 220)" fill={regions['petale-4'] ?? '#fff'} /></g>
          <g role="button" tabIndex={0} aria-label="Pétale 5" onClick={() => colorRegion('petale-5')} onKeyDown={(event) => keyColor(event, 'petale-5')}><ellipse cx="119" cy="149" rx="42" ry="62" transform="rotate(288 119 149)" fill={regions['petale-5'] ?? '#fff'} /></g>
          <g role="button" tabIndex={0} aria-label="Cœur de la fleur" onClick={() => colorRegion('coeur')} onKeyDown={(event) => keyColor(event, 'coeur')}><circle cx="180" cy="174" r="48" fill={regions.coeur ?? '#fff'} /></g>
          <g role="button" tabIndex={0} aria-label="Pot de fleurs" onClick={() => colorRegion('pot')} onKeyDown={(event) => keyColor(event, 'pot')}><path d="M116 305h128l-17 62h-94Z" fill={regions.pot ?? '#fff'} /></g>
          <g fill="none" stroke="#5d5367" strokeWidth="5" strokeLinejoin="round" pointerEvents="none">
            <ellipse cx="180" cy="105" rx="42" ry="62" /><ellipse cx="241" cy="149" rx="42" ry="62" transform="rotate(72 241 149)" /><ellipse cx="217" cy="220" rx="42" ry="62" transform="rotate(144 217 220)" /><ellipse cx="143" cy="220" rx="42" ry="62" transform="rotate(216 143 220)" /><ellipse cx="119" cy="149" rx="42" ry="62" transform="rotate(288 119 149)" /><circle cx="180" cy="174" r="48" /><path d="M116 305h128l-17 62h-94Z" />
          </g>
        </svg>
        <div className="coloring-progress"><Sparkles /><strong>{Object.keys(regions).length}</strong><span>sur 7 parties colorées</span></div>
      </div>
    </div>
  )
}

interface MemoryCard {
  id: number
  pair: string
  animal: 'vache' | 'lapin' | 'elephant'
  label: string
}

function MemoryGame({ onWin }: { onWin: () => void }) {
  const [cards, setCards] = useState<MemoryCard[]>(() => {
    const animals: Omit<MemoryCard, 'id'>[] = [
      { pair: 'vache', animal: 'vache', label: 'Vache' },
      { pair: 'lapin', animal: 'lapin', label: 'Lapin' },
      { pair: 'elephant', animal: 'elephant', label: 'Éléphant' },
    ]
    const items = animals.flatMap((animal) => [{ ...animal }, { ...animal }])
    return items.map((item, index) => ({ ...item, id: index })).sort(() => Math.random() - 0.5)
  })
  const [open, setOpen] = useState<number[]>([])
  const [matched, setMatched] = useState<number[]>([])
  const [moves, setMoves] = useState(0)

  const flip = (card: MemoryCard) => {
    if (open.length === 2 || open.includes(card.id) || matched.includes(card.id)) return
    const next = [...open, card.id]
    setOpen(next)
    if (next.length < 2) return
    setMoves((current) => current + 1)

    const first = cards.find((item) => item.id === next[0])!
    if (first.pair === card.pair) {
      const nextMatched = [...matched, ...next]
      window.setTimeout(() => {
        setMatched(nextMatched)
        setOpen([])
        if (nextMatched.length === cards.length) window.setTimeout(onWin, 400)
      }, 550)
    } else {
      window.setTimeout(() => setOpen([]), 850)
    }
  }

  const restart = () => {
    setCards((current) => [...current].sort(() => Math.random() - 0.5))
    setOpen([])
    setMatched([])
    setMoves(0)
  }

  return (
    <div className="memory-game game-column">
      <GameGuide icon="👀">Touche deux cartes et retrouve les animaux identiques.</GameGuide>
      <div className="memory-toolbar"><span>{matched.length / 2} paire{matched.length > 2 ? 's' : ''} trouvée{matched.length > 2 ? 's' : ''}</span><button onClick={restart}><RotateCcw /> Recommencer</button></div>
      <div className="memory-grid">
        {cards.map((card) => {
          const visible = open.includes(card.id) || matched.includes(card.id)
          return (
            <button key={card.id} className={`${visible ? 'is-open' : ''} ${matched.includes(card.id) ? 'is-matched' : ''}`} onClick={() => flip(card)} aria-label={visible ? `Carte ${card.label}` : 'Carte cachée'}>
              <span className="memory-card__back">?</span>
              <span className="memory-card__face" aria-hidden="true">
                <span className={`memory-card__portrait memory-card__portrait--${card.animal}`} />
                <span className="memory-card__name">{card.label}</span>
              </span>
            </button>
          )
        })}
      </div>
      <p className="creative-message">{moves === 0 ? 'Où sont les paires ?' : `${moves} essai${moves > 1 ? 's' : ''} — continue !`}</p>
    </div>
  )
}

function PuzzleGame({ onWin }: { onWin: () => void }) {
  const [pieces, setPieces] = useState([2, 0, 3, 1])
  const [selected, setSelected] = useState<number | null>(null)
  const [moves, setMoves] = useState(0)

  const choose = (index: number) => {
    if (selected === null) {
      setSelected(index)
      return
    }
    if (selected === index) {
      setSelected(null)
      return
    }

    const next = [...pieces]
    ;[next[selected], next[index]] = [next[index], next[selected]]
    setPieces(next)
    setSelected(null)
    setMoves((current) => current + 1)
    if (next.every((piece, position) => piece === position)) window.setTimeout(onWin, 550)
  }

  return (
    <div className="puzzle-game game-column">
      <GameGuide icon="🧩">Choisis deux morceaux pour échanger leur place.</GameGuide>
      <div className="puzzle-board" aria-label="Puzzle du jardin de Pip">
        {pieces.map((piece, index) => <button key={`${piece}-${index}`} className={selected === index ? 'is-selected' : ''} onClick={() => choose(index)} aria-label={`Morceau ${piece + 1}, position ${index + 1}`}><span className={`puzzle-piece puzzle-piece--${piece}`} /></button>)}
      </div>
      <div className="puzzle-help"><Hand /><span>{selected === null ? 'Choisis un premier morceau.' : 'Maintenant, choisis le morceau à échanger.'}</span><strong>{moves} échange{moves > 1 ? 's' : ''}</strong></div>
    </div>
  )
}

function CreativeCompletion({ game, onClose }: { game: (typeof creativeGames)[number]; onClose: () => void }) {
  return (
    <div className="creative-completion">
      <div className="creative-completion__content">
        <PipMascot size="large" mood="celebrate" />
        <span className="section-kicker">Activité réussie</span>
        <h1>Bravo, Awes !</h1>
        <p>Tu as terminé « {game.title} » et gagné deux nouvelles étoiles.</p>
        <div className="creative-stars"><Star fill="currentColor" /><Star fill="currentColor" /></div>
        <button onClick={onClose}>Retour au jardin <Check /></button>
      </div>
    </div>
  )
}
