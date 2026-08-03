import { getTopic } from './data'
import type { LearnerProgress, LessonSummary, TopicId, TopicMastery } from './types'

const clampScore = (score: number) => Math.max(0, Math.min(100, Math.round(score)))

export function calculateLessonScore(summary: LessonSummary) {
  if (!summary.results.length) return 0

  const total = summary.results.reduce((sum, result) => {
    const attemptScore = result.attempts <= 1 ? 100 : result.attempts === 2 ? 72 : 45
    return sum + Math.max(25, attemptScore - (result.hintUsed ? 10 : 0))
  }, 0)

  return clampScore(total / summary.results.length)
}

export function updateTopicMastery(current: TopicMastery | undefined, summary: LessonSummary): TopicMastery {
  const lessonScore = calculateLessonScore(summary)
  const firstTryCorrect = summary.results.filter((result) => result.attempts === 1).length
  const hintsUsed = summary.results.filter((result) => result.hintUsed).length

  return {
    score: current ? clampScore(current.score * 0.6 + lessonScore * 0.4) : lessonScore,
    lessonsCompleted: (current?.lessonsCompleted ?? 0) + 1,
    questionsAnswered: (current?.questionsAnswered ?? 0) + summary.results.length,
    firstTryCorrect: (current?.firstTryCorrect ?? 0) + firstTryCorrect,
    hintsUsed: (current?.hintsUsed ?? 0) + hintsUsed,
    lastPracticedAt: new Date().toISOString(),
  }
}

export function getTopicMasteryScore(progress: LearnerProgress, topicId: TopicId) {
  const saved = progress.mastery?.[topicId]?.score
  if (typeof saved === 'number') return saved
  return progress.completedTopics.includes(topicId) ? 60 : 0
}

export function getMasteryLabel(score: number) {
  if (score >= 85) return 'Bien maîtrisé'
  if (score >= 65) return 'En bonne voie'
  if (score >= 40) return 'En progrès'
  if (score > 0) return 'À renforcer'
  return 'À découvrir'
}

export function getAdaptiveRecommendation(topicIds: TopicId[], progress: LearnerProgress) {
  const ranked = topicIds
    .map((topicId, index) => {
      const mastery = progress.mastery?.[topicId]
      return {
        topic: getTopic(topicId),
        score: getTopicMasteryScore(progress, topicId),
        lastPracticedAt: mastery?.lastPracticedAt ?? '',
        index,
      }
    })
    .sort((a, b) => a.score - b.score || a.lastPracticedAt.localeCompare(b.lastPracticedAt) || a.index - b.index)

  const focus = ranked[0]
  const reason = focus.score === 0
    ? `Une nouvelle découverte choisie pour commencer en douceur.`
    : focus.score < 40
      ? `Pip propose une activité guidée pour consolider cette notion.`
      : focus.score < 65
        ? `Un petit entraînement aidera cette notion à mieux grandir.`
        : `Une révision courte permettra de garder cette belle progression.`

  return { ...focus, reason }
}

export function mergeMasteryMaps(
  local: LearnerProgress['mastery'] = {},
  cloud: LearnerProgress['mastery'] = {},
): LearnerProgress['mastery'] {
  const merged: LearnerProgress['mastery'] = {}
  const topicIds = new Set([...Object.keys(local), ...Object.keys(cloud)] as TopicId[])

  topicIds.forEach((topicId) => {
    const localValue = local[topicId]
    const cloudValue = cloud[topicId]
    if (!localValue) {
      merged[topicId] = cloudValue
      return
    }
    if (!cloudValue) {
      merged[topicId] = localValue
      return
    }

    const localIsNewer = localValue.lastPracticedAt >= cloudValue.lastPracticedAt
    const recent = localIsNewer ? localValue : cloudValue
    merged[topicId] = {
      score: recent.score,
      lessonsCompleted: Math.max(localValue.lessonsCompleted, cloudValue.lessonsCompleted),
      questionsAnswered: Math.max(localValue.questionsAnswered, cloudValue.questionsAnswered),
      firstTryCorrect: Math.max(localValue.firstTryCorrect, cloudValue.firstTryCorrect),
      hintsUsed: Math.max(localValue.hintsUsed, cloudValue.hintsUsed),
      lastPracticedAt: recent.lastPracticedAt,
    }
  })

  return merged
}
