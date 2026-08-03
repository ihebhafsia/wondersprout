import { supabase } from '../lib/supabase'
import { isAgeGroup } from '../ageGroups'
import type { AgeGroup, AppSettings, LearnerProgress, TopicId, TopicMastery } from '../types'

interface ChildProfileRow {
  id: string
  age_band: string
}

interface ProgressRow {
  stars: number
  completed_topics: TopicId[] | null
  badges: string[] | null
  sessions: number
}

interface SettingsRow {
  muted: boolean
  reduced_motion: boolean
  high_contrast: boolean
  dyslexic_font: boolean
  daily_minutes: number
}

interface MasteryRow {
  topic_id: TopicId
  mastery_score: number
  lessons_completed: number
  questions_answered: number
  first_try_correct: number
  hints_used: number
  last_practiced_at: string
}

export interface CloudSnapshot {
  progress: LearnerProgress
  settings: AppSettings
}

async function findAwesProfile(parentId: string) {
  if (!supabase) return null

  const { data, error } = await supabase
    .from('child_profiles')
    .select('id,age_band')
    .eq('parent_id', parentId)
    .eq('slug', 'awes')
    .maybeSingle<ChildProfileRow>()

  if (error) throw error
  return data
}

async function ensureAwesProfile(parentId: string, ageGroup: AgeGroup) {
  if (!supabase) return null

  const { data, error } = await supabase
    .from('child_profiles')
    .upsert(
      {
        parent_id: parentId,
        nickname: 'Awes',
        slug: 'awes',
        age_band: ageGroup,
        avatar_key: 'sunny-sprout',
      },
      { onConflict: 'parent_id,slug' },
    )
    .select('id,age_band')
    .single<ChildProfileRow>()

  if (error) throw error
  return data
}

export async function loadAwesSnapshot(parentId: string): Promise<CloudSnapshot | null> {
  if (!supabase) return null
  const child = await findAwesProfile(parentId)
  if (!child) return null

  const [progressResult, settingsResult, masteryResult] = await Promise.all([
    supabase.from('child_progress').select('stars,completed_topics,badges,sessions').eq('child_id', child.id).maybeSingle<ProgressRow>(),
    supabase.from('child_settings').select('muted,reduced_motion,high_contrast,dyslexic_font,daily_minutes').eq('child_id', child.id).maybeSingle<SettingsRow>(),
    supabase.from('topic_mastery').select('topic_id,mastery_score,lessons_completed,questions_answered,first_try_correct,hints_used,last_practiced_at').eq('child_id', child.id).returns<MasteryRow[]>(),
  ])

  if (progressResult.error) throw progressResult.error
  if (settingsResult.error) throw settingsResult.error
  if (masteryResult.error) throw masteryResult.error
  if (!progressResult.data || !settingsResult.data) return null

  const mastery = (masteryResult.data ?? []).reduce<LearnerProgress['mastery']>((result, row) => {
    const value: TopicMastery = {
      score: row.mastery_score,
      lessonsCompleted: row.lessons_completed,
      questionsAnswered: row.questions_answered,
      firstTryCorrect: row.first_try_correct,
      hintsUsed: row.hints_used,
      lastPracticedAt: row.last_practiced_at,
    }
    result[row.topic_id] = value
    return result
  }, {})

  return {
    progress: {
      stars: progressResult.data.stars,
      completedTopics: progressResult.data.completed_topics ?? [],
      badges: progressResult.data.badges ?? [],
      sessions: progressResult.data.sessions,
      mastery,
    },
    settings: {
      ageGroup: isAgeGroup(child.age_band) ? child.age_band : '3-4',
      muted: settingsResult.data.muted,
      reducedMotion: settingsResult.data.reduced_motion,
      highContrast: settingsResult.data.high_contrast,
      dyslexicFont: settingsResult.data.dyslexic_font,
      dailyMinutes: settingsResult.data.daily_minutes,
    },
  }
}

export async function syncAwesSnapshot(parentId: string, progress: LearnerProgress, settings: AppSettings) {
  if (!supabase) return
  const child = await ensureAwesProfile(parentId, settings.ageGroup)
  if (!child) return

  const masteryRows = Object.entries(progress.mastery ?? {}).map(([topicId, mastery]) => ({
    child_id: child.id,
    topic_id: topicId,
    mastery_score: mastery!.score,
    lessons_completed: mastery!.lessonsCompleted,
    questions_answered: mastery!.questionsAnswered,
    first_try_correct: mastery!.firstTryCorrect,
    hints_used: mastery!.hintsUsed,
    last_practiced_at: mastery!.lastPracticedAt,
    updated_at: new Date().toISOString(),
  }))

  const masteryRequest = masteryRows.length
    ? supabase.from('topic_mastery').upsert(masteryRows, { onConflict: 'child_id,topic_id' })
    : Promise.resolve({ error: null })

  const [progressResult, settingsResult, masteryResult] = await Promise.all([
    supabase.from('child_progress').upsert({
      child_id: child.id,
      stars: progress.stars,
      completed_topics: progress.completedTopics,
      badges: progress.badges,
      sessions: progress.sessions,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'child_id' }),
    supabase.from('child_settings').upsert({
      child_id: child.id,
      muted: settings.muted,
      reduced_motion: settings.reducedMotion,
      high_contrast: settings.highContrast,
      dyslexic_font: settings.dyslexicFont,
      daily_minutes: settings.dailyMinutes,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'child_id' }),
    masteryRequest,
  ])

  if (progressResult.error) throw progressResult.error
  if (settingsResult.error) throw settingsResult.error
  if (masteryResult.error) throw masteryResult.error
}
