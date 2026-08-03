export interface LearningLevel {
  number: number
  name: string
  stars: number
  emoji: string
  description: string
}

export const learningLevels: LearningLevel[] = [
  { number: 1, name: 'Petite graine', stars: 0, emoji: '🌱', description: 'La première aventure commence.' },
  { number: 2, name: 'Jeune pousse', stars: 5, emoji: '🌿', description: 'Les premières découvertes grandissent.' },
  { number: 3, name: 'Feuille curieuse', stars: 12, emoji: '🍃', description: 'Awes explore avec curiosité.' },
  { number: 4, name: 'Petit bourgeon', stars: 20, emoji: '🌼', description: 'De nouvelles idées apparaissent.' },
  { number: 5, name: 'Fleur joyeuse', stars: 30, emoji: '🌷', description: 'Le jardin devient très coloré.' },
  { number: 6, name: 'Abeille maligne', stars: 42, emoji: '🐝', description: 'La mémoire et l’écoute progressent.' },
  { number: 7, name: 'Explorateur des sons', stars: 56, emoji: '👂', description: 'Les sons et les mots deviennent familiers.' },
  { number: 8, name: 'Gardien du jardin', stars: 72, emoji: '🪴', description: 'Chaque univers est bien entretenu.' },
  { number: 9, name: 'Étoile savante', stars: 90, emoji: '⭐', description: 'Les grandes découvertes brillent.' },
  { number: 10, name: 'Grand ami de Pip', stars: 110, emoji: '🏆', description: 'Une magnifique aventure accomplie.' },
]

export function getLearningLevel(stars: number) {
  return [...learningLevels].reverse().find((level) => stars >= level.stars) ?? learningLevels[0]
}

export function getLevelProgress(stars: number) {
  const current = getLearningLevel(stars)
  const next = learningLevels[current.number]

  if (!next) return { current, next: null, percent: 100, starsRemaining: 0 }

  const span = next.stars - current.stars
  const earned = Math.max(0, stars - current.stars)

  return {
    current,
    next,
    percent: Math.min(100, Math.round((earned / span) * 100)),
    starsRemaining: Math.max(0, next.stars - stars),
  }
}
