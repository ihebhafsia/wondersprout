import type { AgeGroup, TopicId } from './types'

export interface AgeGroupConfig {
  id: AgeGroup
  label: string
  title: string
  description: string
  topicIds: TopicId[]
  dailyPath: TopicId[]
}

export const ageGroups: AgeGroupConfig[] = [
  { id: '3-4', label: '3–4 ans', title: 'Premières découvertes', description: 'Couleurs, formes, premiers nombres, animaux et aliments.', topicIds: ['colors', 'shapes', 'numbers', 'animals', 'food'], dailyPath: ['colors', 'shapes', 'numbers'] },
  { id: '4-5', label: '4–5 ans', title: 'Petit explorateur', description: 'Premières lettres, nombres, sons et vocabulaire.', topicIds: ['alphabet', 'numbers', 'sounds', 'animals', 'food'], dailyPath: ['alphabet', 'numbers', 'sounds'] },
  { id: '5-6', label: '5–6 ans', title: 'Curieux des mots', description: 'Lecture, additions, alphabet et sons.', topicIds: ['reading', 'addition', 'alphabet', 'sounds'], dailyPath: ['reading', 'addition', 'sounds'] },
  { id: '6-7', label: '6–7 ans', title: 'Aventurier des savoirs', description: 'Lecture, additions, soustractions et heure.', topicIds: ['reading', 'addition', 'subtraction', 'time'], dailyPath: ['reading', 'addition', 'subtraction'] },
  { id: '7-8', label: '7–8 ans', title: 'Jardinier malin', description: 'Multiplication, logique, sciences et lecture.', topicIds: ['multiplication', 'logic', 'science', 'reading'], dailyPath: ['multiplication', 'logic', 'science'] },
  { id: '8-9', label: '8–9 ans', title: 'Explorateur confirmé', description: 'Grammaire, division, géographie et sciences.', topicIds: ['grammar', 'division', 'geography', 'science'], dailyPath: ['grammar', 'division', 'geography'] },
  { id: '9-10', label: '9–10 ans', title: 'Grand ami du savoir', description: 'Fractions, géométrie, histoire et grammaire.', topicIds: ['fractions', 'geometry', 'history', 'grammar'], dailyPath: ['fractions', 'geometry', 'history'] },
]

export const ageGroupIds = ageGroups.map((group) => group.id)

export function isAgeGroup(value: unknown): value is AgeGroup {
  return typeof value === 'string' && ageGroupIds.includes(value as AgeGroup)
}

export function getAgeGroupConfig(ageGroup: AgeGroup) {
  return ageGroups.find((group) => group.id === ageGroup) ?? ageGroups[0]
}
