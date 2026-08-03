import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Check,
  ChevronRight,
  Clock3,
  Cloud,
  CloudOff,
  Heart,
  Home,
  Leaf,
  LockKeyhole,
  LogOut,
  Mail,
  Map,
  Medal,
  Pause,
  Play,
  RotateCcw,
  RefreshCw,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { getTopic } from './data'
import { PipMascot } from './components/PipMascot'
import { CreativeGameModal, creativeGames } from './components/CreativeGames'
import type { CreativeGameId } from './components/CreativeGames'
import { useAuth } from './auth/AuthContext'
import { loadAwesSnapshot, syncAwesSnapshot } from './services/cloudSync'
import { getLearningLevel, getLevelProgress, learningLevels } from './levels'
import { ageGroups, getAgeGroupConfig } from './ageGroups'
import { getAdaptiveRecommendation, getMasteryLabel, getTopicMasteryScore, mergeMasteryMaps, updateTopicMastery } from './adaptive'
import type { AgeGroup, AnswerOption, AppSettings, LearnerProgress, LearningTopic, LessonSummary, QuestionResult, TopicId } from './types'

type View = 'landing' | 'dashboard' | 'levels' | 'rewards' | 'parent'
type CloudSyncState = 'local' | 'loading' | 'syncing' | 'synced' | 'error'

const defaultProgress: LearnerProgress = {
  stars: 0,
  completedTopics: [],
  badges: [],
  sessions: 0,
  mastery: {},
}

const defaultSettings: AppSettings = {
  ageGroup: '3-4',
  muted: false,
  reducedMotion: false,
  highContrast: false,
  dyslexicFont: false,
  dailyMinutes: 15,
}

function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key)
      if (!saved) return initial
      const parsed = JSON.parse(saved) as T
      if (typeof initial === 'object' && initial !== null && !Array.isArray(initial) && typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)) {
        return { ...initial, ...parsed }
      }
      return parsed
    } catch {
      return initial
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue] as const
}

function speak(text: string, muted: boolean) {
  if (muted || !('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const message = new SpeechSynthesisUtterance(text)
  message.lang = 'fr-FR'
  message.rate = 0.82
  message.pitch = 1.08
  window.speechSynthesis.speak(message)
}

export default function App() {
  const { session } = useAuth()
  const [view, setView] = useState<View>('landing')
  const [activeTopic, setActiveTopic] = useState<LearningTopic | null>(null)
  const [activeCreativeGame, setActiveCreativeGame] = useState<CreativeGameId | null>(null)
  const [gateOpen, setGateOpen] = useState(false)
  const [progress, setProgress] = useStoredState<LearnerProgress>('wondersprout-progress', defaultProgress)
  const [settings, setSettings] = useStoredState<AppSettings>('wondersprout-settings', defaultSettings)
  const [cloudUserLoaded, setCloudUserLoaded] = useState<string | null>(null)
  const [cloudSyncState, setCloudSyncState] = useState<CloudSyncState>('local')

  useEffect(() => {
    const userId = session?.user.id
    if (!userId) {
      setCloudUserLoaded(null)
      setCloudSyncState('local')
      return
    }
    if (cloudUserLoaded === userId) return

    setCloudSyncState('loading')
    void loadAwesSnapshot(userId)
      .then((snapshot) => {
        if (snapshot) {
          setProgress((local) => ({
            stars: Math.max(local.stars, snapshot.progress.stars),
            sessions: Math.max(local.sessions, snapshot.progress.sessions),
            completedTopics: [...new Set([...local.completedTopics, ...snapshot.progress.completedTopics])],
            badges: [...new Set([...local.badges, ...snapshot.progress.badges])],
            mastery: mergeMasteryMaps(local.mastery, snapshot.progress.mastery),
          }))
          setSettings(snapshot.settings)
        }
        setCloudUserLoaded(userId)
        setCloudSyncState('synced')
      })
      .catch(() => {
        setCloudUserLoaded(userId)
        setCloudSyncState('error')
      })
  }, [session?.user.id, cloudUserLoaded, setProgress, setSettings])

  useEffect(() => {
    const userId = session?.user.id
    if (!userId || cloudUserLoaded !== userId) return

    setCloudSyncState('syncing')
    const timeout = window.setTimeout(() => {
      void syncAwesSnapshot(userId, progress, settings)
        .then(() => setCloudSyncState('synced'))
        .catch(() => setCloudSyncState('error'))
    }, 700)

    return () => window.clearTimeout(timeout)
  }, [session?.user.id, cloudUserLoaded, progress, settings])

  const completeTopic = (topicId: TopicId, summary: LessonSummary) => {
    setProgress((current) => {
      const firstCompletion = !current.completedTopics.includes(topicId)
      return {
        ...current,
        stars: current.stars + (firstCompletion ? 3 : 1),
        sessions: current.sessions + 1,
        completedTopics: firstCompletion
          ? [...current.completedTopics, topicId]
          : current.completedTopics,
        badges:
          firstCompletion && current.completedTopics.length === 2 && !current.badges.includes('Première aventure')
            ? [...current.badges, 'Première aventure']
            : current.badges,
        mastery: {
          ...current.mastery,
          [topicId]: updateTopicMastery(current.mastery?.[topicId], summary),
        },
      }
    })
  }

  const completeCreativeGame = () => {
    setProgress((current) => ({
      ...current,
      stars: current.stars + 2,
      sessions: current.sessions + 1,
    }))
  }

  const openParentGate = () => setGateOpen(true)

  const appClasses = [
    'app',
    settings.reducedMotion && 'reduce-motion',
    settings.highContrast && 'high-contrast',
    settings.dyslexicFont && 'dyslexic-font',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={appClasses}>
      {view !== 'landing' && view !== 'parent' && (
        <TopBar
          view={view}
          stars={progress.stars}
          muted={settings.muted}
          onToggleSound={() => setSettings((current) => ({ ...current, muted: !current.muted }))}
          onNavigate={setView}
          onParent={openParentGate}
        />
      )}

      {view === 'landing' && (
        <LandingPage
          ageGroup={settings.ageGroup}
          muted={settings.muted}
          onAgeGroupChange={(ageGroup) => setSettings((current) => ({ ...current, ageGroup }))}
          onStart={() => setView('dashboard')}
          onParent={openParentGate}
        />
      )}

      {view === 'dashboard' && (
        <Dashboard
          ageGroup={settings.ageGroup}
          progress={progress}
          onOpenTopic={(topic) => setActiveTopic(topic)}
          onOpenCreativeGame={setActiveCreativeGame}
          onLevels={() => setView('levels')}
          onRewards={() => setView('rewards')}
        />
      )}

      {view === 'levels' && <LevelsPage stars={progress.stars} onBack={() => setView('dashboard')} />}

      {view === 'rewards' && <RewardsPage ageGroup={settings.ageGroup} progress={progress} onBack={() => setView('dashboard')} />}

      {view === 'parent' && (
        <ParentDashboard
          progress={progress}
          settings={settings}
          cloudSyncState={cloudSyncState}
          onSettingsChange={setSettings}
          onClose={() => setView('dashboard')}
        />
      )}

      {activeTopic && (
        <LessonPlayer
          masteryScore={getTopicMasteryScore(progress, activeTopic.id)}
          topic={activeTopic}
          muted={settings.muted}
          onToggleSound={() => setSettings((current) => ({ ...current, muted: !current.muted }))}
          onClose={() => setActiveTopic(null)}
          onComplete={completeTopic}
        />
      )}

      {activeCreativeGame && (
        <CreativeGameModal
          gameId={activeCreativeGame}
          onClose={() => setActiveCreativeGame(null)}
          onComplete={completeCreativeGame}
        />
      )}

      {gateOpen && (
        <ParentGate
          onClose={() => setGateOpen(false)}
          onUnlock={() => {
            setGateOpen(false)
            setView('parent')
          }}
        />
      )}
    </div>
  )
}

interface TopBarProps {
  view: View
  stars: number
  muted: boolean
  onToggleSound: () => void
  onNavigate: (view: View) => void
  onParent: () => void
}

function TopBar({ view, stars, muted, onToggleSound, onNavigate, onParent }: TopBarProps) {
  const level = getLearningLevel(stars)

  return (
    <header className="topbar">
      <button className="brand" onClick={() => onNavigate('dashboard')} aria-label="Accueil WonderSprout">
        <span className="brand__mark"><Leaf size={24} /></span>
        <span>Wonder<span>Sprout</span></span>
      </button>
      <nav className="topbar__nav" aria-label="Navigation principale">
        <button className={view === 'dashboard' ? 'is-active' : ''} onClick={() => onNavigate('dashboard')}>
          <Home size={20} /> <span>Mon jardin</span>
        </button>
        <button className={view === 'levels' ? 'is-active' : ''} onClick={() => onNavigate('levels')}>
          <Map size={20} /> <span>Niveaux</span>
        </button>
        <button className={view === 'rewards' ? 'is-active' : ''} onClick={() => onNavigate('rewards')}>
          <Trophy size={20} /> <span>Récompenses</span>
        </button>
      </nav>
      <div className="topbar__actions">
        <div className="level-pill" aria-label={`Niveau ${level.number}, ${level.name}`}><span>{level.emoji}</span> Niv. {level.number}</div>
        <div className="star-pill" aria-label={`${stars} étoiles gagnées`}><Star size={19} fill="currentColor" /> {stars}</div>
        <button className="icon-button" onClick={onToggleSound} aria-label={muted ? 'Activer le son' : 'Couper le son'}>
          {muted ? <VolumeX /> : <Volume2 />}
        </button>
        <button className="profile-button" onClick={onParent} aria-label="Ouvrir l’espace parent">
          <span>AW</span>
          <LockKeyhole size={15} />
        </button>
      </div>
    </header>
  )
}

function LandingPage({ ageGroup, onAgeGroupChange, onStart, onParent, muted }: { ageGroup: AgeGroup; onAgeGroupChange: (ageGroup: AgeGroup) => void; onStart: () => void; onParent: () => void; muted: boolean }) {
  const ageConfig = getAgeGroupConfig(ageGroup)

  return (
    <main className="landing">
      <header className="landing__header">
        <div className="brand brand--static">
          <span className="brand__mark"><Leaf size={24} /></span>
          <span>Wonder<span>Sprout</span></span>
        </div>
        <button className="parent-link" onClick={onParent}><LockKeyhole size={17} /> Espace parents</button>
      </header>

      <section className="hero">
        <div className="hero__copy">
          <div className="eyebrow"><Sparkles size={17} /> Parcours {ageConfig.label}</div>
          <h1>De grandes découvertes avec <span>de petits gestes.</span></h1>
          <p>{ageConfig.description} Des aventures adaptées au rythme de chaque enfant.</p>
          <label className="landing-age-picker">
            <span>Âge de l’enfant</span>
            <select value={ageGroup} onChange={(event) => onAgeGroupChange(event.target.value as AgeGroup)} aria-label="Tranche d’âge">
              {ageGroups.map((group) => <option value={group.id} key={group.id}>{group.label} — {group.title}</option>)}
            </select>
          </label>
          <div className="hero__actions">
            <button
              className="primary-button primary-button--large"
              onClick={() => {
                speak('Bonjour, petit explorateur ! Faisons pousser quelque chose de merveilleux.', muted)
                onStart()
              }}
            >
              <Play size={22} fill="currentColor" /> Commencer l’aventure
            </button>
            <span className="hero__note"><ShieldCheck size={18} /> Sûr, calme et sans publicité</span>
          </div>
          <div className="trust-row" aria-label="Avantages de WonderSprout">
            <div><span>5</span><p>minutes d’aventure</p></div>
            <div><span>0</span><p>pub ou achat</p></div>
            <div><Heart fill="currentColor" /><p>pour les petites mains</p></div>
          </div>
        </div>

        <div className="hero__world" aria-label="Pip la luciole te souhaite la bienvenue">
          <div className="hero__sun" />
          <div className="hero__cloud hero__cloud--one" />
          <div className="hero__cloud hero__cloud--two" />
          <div className="speech-bubble">Coucou ! Moi, c’est Pip.<br /><strong>Apprenons ensemble !</strong></div>
          <PipMascot mood="happy" size="large" />
          <span className="floating-shape floating-shape--a">A</span>
          <span className="floating-shape floating-shape--circle" />
          <span className="floating-shape floating-shape--star">★</span>
          <div className="hero__hill hero__hill--back" />
          <div className="hero__hill hero__hill--front" />
          <div className="hero__flowers">🌼 &nbsp; 🌷 &nbsp; 🌼</div>
        </div>
      </section>

      <section className="learning-preview" aria-labelledby="learning-preview-title">
        <div>
          <span className="section-kicker">Un petit monde à découvrir</span>
          <h2 id="learning-preview-title">Qu’allons-nous découvrir aujourd’hui ?</h2>
        </div>
        <div className="preview-chips">
          {ageConfig.topicIds.map(getTopic).map((topic) => (
            <button key={topic.id} style={{ '--chip': topic.pale, '--chip-accent': topic.color } as React.CSSProperties} onClick={onStart}>
              <span>{topic.emoji}</span>{topic.shortTitle}
            </button>
          ))}
        </div>
      </section>
    </main>
  )
}

interface DashboardProps {
  ageGroup: AgeGroup
  progress: LearnerProgress
  onOpenTopic: (topic: LearningTopic) => void
  onOpenCreativeGame: (gameId: CreativeGameId) => void
  onLevels: () => void
  onRewards: () => void
}

function Dashboard({ ageGroup, progress, onOpenTopic, onOpenCreativeGame, onLevels, onRewards }: DashboardProps) {
  const ageConfig = getAgeGroupConfig(ageGroup)
  const curriculumTopics = ageConfig.topicIds.map(getTopic)
  const completedCurriculumTopics = curriculumTopics.filter((topic) => progress.completedTopics.includes(topic.id))
  const flowerSymbols = ['🌷', '🌻', '🌼', '🌺', '🪻', '🌸', '🌹']
  const dailyPath = ageConfig.dailyPath
  const dailyTotal = dailyPath.length
  const dailyCompleted = dailyPath.filter((id) => progress.completedTopics.includes(id)).length
  const adaptiveFocus = getAdaptiveRecommendation(dailyPath, progress)
  const nextTopic = adaptiveFocus.topic
  const levelProgress = getLevelProgress(progress.stars)

  return (
    <main className="dashboard page-shell">
      <section className="welcome-row">
        <div>
          <span className="section-kicker">Parcours {ageConfig.label} · {ageConfig.title}</span>
          <h1>Bonjour, Awes ! <span aria-hidden="true">👋</span></h1>
          <p>Pip a trouvé quelque chose de nouveau pour ton jardin.</p>
        </div>
        <div className="tiny-weather" aria-label="Une journée ensoleillée"><span>☀️</span><div><strong>Grand soleil</strong><small>Une belle journée pour apprendre</small></div></div>
      </section>

      <section className="level-summary" aria-label={`Progression du niveau ${levelProgress.current.number}`}>
        <span className="level-summary__icon" aria-hidden="true">{levelProgress.current.emoji}</span>
        <div className="level-summary__content">
          <span>Niveau {levelProgress.current.number} sur 10</span>
          <h2>{levelProgress.current.name}</h2>
          <div className="level-summary__track" aria-label={`${levelProgress.percent} pour cent vers le prochain niveau`}><i style={{ width: `${levelProgress.percent}%` }} /></div>
          <small>{levelProgress.next ? `Encore ${levelProgress.starsRemaining} étoile${levelProgress.starsRemaining > 1 ? 's' : ''} pour « ${levelProgress.next.name} »` : 'Tous les niveaux sont débloqués !'}</small>
        </div>
        <button onClick={onLevels}>Voir les 10 niveaux <ChevronRight /></button>
      </section>

      <section className="today-card">
        <div className="today-card__mascot"><PipMascot size="medium" mood="happy" /></div>
        <div className="today-card__copy">
          <div className="eyebrow eyebrow--light"><Sparkles size={16} /> La petite mission du jour</div>
          <h2>{dailyCompleted === dailyTotal ? 'Ton jardin brille de mille feux !' : `Découvrons les ${nextTopic.shortTitle.toLowerCase()} !`}</h2>
          <p>{dailyCompleted === dailyTotal ? 'Tu as terminé toutes les étapes. Tu peux rejouer à l’aventure de ton choix.' : nextTopic.description}</p>
          <div className="adaptive-reason"><Sparkles size={15} /><span><strong>Choisi pour Awes</strong>{adaptiveFocus.reason}</span></div>
          <button className="sun-button" onClick={() => onOpenTopic(nextTopic)}>
            <Play size={20} fill="currentColor" /> {dailyCompleted === dailyTotal ? 'Rejouer' : 'C’est parti !'}
          </button>
        </div>
        <div className="quest-progress">
          <div className="quest-progress__label"><span>Étapes du jour</span><strong>{dailyCompleted} sur {dailyTotal}</strong></div>
          <div className="quest-path" aria-label={`${dailyCompleted} étapes terminées sur ${dailyTotal}`}>
            {dailyPath.map((id, index) => {
              const done = progress.completedTopics.includes(id)
              return (
                <div className={`quest-step ${done ? 'is-done' : ''}`} key={id}>
                  <span>{done ? <Check size={18} /> : index + 1}</span>
                  {index < dailyPath.length - 1 && <i />}
                </div>
              )
            })}
          </div>
          <small>{dailyCompleted === dailyTotal ? 'Tout est terminé, bravo !' : `Encore ${dailyTotal - dailyCompleted} petite${dailyTotal - dailyCompleted === 1 ? '' : 's'} étape${dailyTotal - dailyCompleted === 1 ? '' : 's'}`}</small>
        </div>
      </section>

      <section className="learning-section" aria-labelledby="learning-title">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Choisis un univers</span>
            <h2 id="learning-title">Ton jardin d’apprentissage</h2>
          </div>
          <button className="text-button" onClick={onRewards}>Voir mes trésors <ChevronRight size={18} /></button>
        </div>
        <div className="topic-grid">
          {curriculumTopics.map((topic) => {
            const complete = progress.completedTopics.includes(topic.id)
            return (
              <button
                className="topic-card"
                key={topic.id}
                onClick={() => onOpenTopic(topic)}
                style={{ '--topic': topic.color, '--topic-pale': topic.pale } as React.CSSProperties}
              >
                <span className="topic-card__art" aria-hidden="true">{topic.emoji}</span>
                <span className="topic-card__status">{complete ? <><Check size={14} /> Fleuri</> : `${topic.questions.length} petits jeux`}</span>
                <strong>{topic.shortTitle}</strong>
                <small>{topic.description}</small>
                <span className="topic-card__play">{complete ? <RotateCcw size={18} /> : <Play size={17} fill="currentColor" />} {complete ? 'Rejouer' : 'Explorer'}</span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="creative-section" aria-labelledby="creative-title">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Apprendre avec ses mains</span>
            <h2 id="creative-title">L’atelier créatif</h2>
          </div>
          <span className="creative-section__hint"><Sparkles size={17} /> 2 étoiles par activité</span>
        </div>
        <div className="creative-card-grid">
          {creativeGames.map((game) => (
            <button
              key={game.id}
              className="creative-card"
              onClick={() => onOpenCreativeGame(game.id)}
              style={{ '--creative': game.color, '--creative-pale': game.pale } as React.CSSProperties}
            >
              <span className="creative-card__emoji">{game.emoji}</span>
              <span><strong>{game.title}</strong><small>{game.description}</small></span>
              <i><Play size={16} fill="currentColor" /></i>
            </button>
          ))}
        </div>
      </section>

      <section className="garden-strip">
        <div className="garden-strip__icon">🌱</div>
        <div><span className="section-kicker">Mon jardin · {ageConfig.label}</span><h2>{completedCurriculumTopics.length ? `${completedCurriculumTopics.length} fleur${completedCurriculumTopics.length > 1 ? 's' : ''} d’apprentissage` : 'Aucune fleur pour le moment'}</h2><p>Chaque petite aventure aide ton jardin à pousser.</p></div>
        <div className="garden-strip__plants" aria-hidden="true">
          {completedCurriculumTopics.length ? completedCurriculumTopics.map((topic, index) => <span key={topic.id}>{flowerSymbols[index % flowerSymbols.length]}</span>) : <span>🌱</span>}
        </div>
        <button className="secondary-button" onClick={onRewards}>Visiter mon jardin <ChevronRight size={18} /></button>
      </section>
    </main>
  )
}

interface LessonPlayerProps {
  masteryScore: number
  topic: LearningTopic
  muted: boolean
  onToggleSound: () => void
  onClose: () => void
  onComplete: (topicId: TopicId, summary: LessonSummary) => void
}

function LessonPlayer({ masteryScore, topic, muted, onToggleSound, onClose, onComplete }: LessonPlayerProps) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [feedback, setFeedback] = useState<'idle' | 'wrong' | 'correct'>('idle')
  const [finished, setFinished] = useState(false)
  const [wrongAttempts, setWrongAttempts] = useState(0)
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([])
  const [questionResults, setQuestionResults] = useState<QuestionResult[]>([])
  const question = topic.questions[questionIndex]

  useEffect(() => {
    if (!finished) speak(question.spokenPrompt, muted)
  }, [finished, muted, question.spokenPrompt])

  const choose = (option: AnswerOption) => {
    if (feedback === 'correct') return
    if (option.id === question.answerId) {
      setFeedback('correct')
      setAnsweredQuestions((current) => current.includes(questionIndex) ? current : [...current, questionIndex])
      const existingResult = questionResults.find((result) => result.questionIndex === questionIndex)
      const nextResults = existingResult
        ? questionResults
        : [...questionResults, { questionIndex, attempts: wrongAttempts + 1, hintUsed: wrongAttempts >= 2 || (masteryScore < 40 && wrongAttempts >= 1) }]
      setQuestionResults(nextResults)
      speak(question.success, muted)
      if (questionIndex === topic.questions.length - 1) {
        window.setTimeout(() => {
          onComplete(topic.id, { results: nextResults })
          setFinished(true)
        }, 950)
      }
    } else {
      setWrongAttempts((current) => current + 1)
      setFeedback('wrong')
      speak(masteryScore < 40 || wrongAttempts >= 1 ? question.hint : 'Presque ! Essaie encore une fois.', muted)
      window.setTimeout(() => setFeedback('idle'), 700)
    }
  }

  const goToQuestion = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= topic.questions.length) return
    setQuestionIndex(nextIndex)
    setFeedback('idle')
    setWrongAttempts(0)
  }

  return (
    <div className="lesson-overlay" role="dialog" aria-modal="true" aria-label={`Activité : ${topic.shortTitle}`}>
      <header className="lesson-header">
        <button className="round-button" onClick={onClose} aria-label="Quitter l’activité"><X /></button>
        <div className="lesson-progress" aria-label={`Question ${questionIndex + 1} sur ${topic.questions.length}`}>
          {topic.questions.map((_, index) => <span className={index <= questionIndex ? 'is-filled' : ''} key={index} />)}
        </div>
        <button className="round-button" onClick={onToggleSound} aria-label={muted ? 'Activer le son' : 'Couper le son'}>{muted ? <VolumeX /> : <Volume2 />}</button>
      </header>

      {!finished ? (
        <div className="lesson-stage" style={{ '--lesson': topic.color, '--lesson-pale': topic.pale } as React.CSSProperties}>
          <div className="lesson-guide">
            <PipMascot size="small" mood={feedback === 'wrong' ? 'thinking' : 'happy'} />
            <button className="prompt-bubble" onClick={() => speak(question.spokenPrompt, muted)} aria-label="Répéter la question">
              <span>{question.prompt}</span><Volume2 size={20} />
            </button>
          </div>

          {question.scene && <div className="question-scene" aria-hidden="true">{question.scene}</div>}

          <div className={`answer-grid ${feedback === 'wrong' ? 'has-wobble' : ''}`}>
            {question.options.map((option) => (
              <button
                className={`answer-card answer-card--${option.kind} ${feedback === 'correct' && option.id === question.answerId ? 'is-correct' : ''}`}
                key={option.id}
                onClick={() => choose(option)}
                aria-label={option.label}
              >
                <OptionVisual option={option} />
                <span>{option.label}</span>
              </button>
            ))}
          </div>

          <div className={`feedback-line feedback-line--${feedback}`} aria-live="polite">
            {feedback === 'correct' && <><Check size={20} /> {question.success}</>}
            {feedback === 'wrong' && <><Heart size={20} /> {masteryScore < 40 || wrongAttempts >= 2 ? question.hint : 'Bien essayé ! Choisis une autre réponse.'}</>}
            {feedback === 'idle' && (wrongAttempts >= 2 || (masteryScore < 40 && wrongAttempts >= 1)) && <><Sparkles size={20} /> {question.hint}</>}
          </div>

          <nav className="lesson-navigation" aria-label="Navigation entre les questions">
            <button
              className="lesson-navigation__button lesson-navigation__button--back"
              onClick={() => goToQuestion(questionIndex - 1)}
              disabled={questionIndex === 0 || (feedback === 'correct' && questionIndex === topic.questions.length - 1)}
              aria-label="Question précédente"
            >
              <ArrowLeft />
              <span>Précédent</span>
            </button>
            <span className="lesson-navigation__count" aria-hidden="true">{questionIndex + 1} / {topic.questions.length}</span>
            <button
              className="lesson-navigation__button lesson-navigation__button--next"
              onClick={() => goToQuestion(questionIndex + 1)}
              disabled={questionIndex === topic.questions.length - 1 || !answeredQuestions.includes(questionIndex)}
              aria-label="Question suivante"
            >
              <span>Suivant</span>
              <ArrowRight />
            </button>
          </nav>
        </div>
      ) : (
        <CompletionCard topic={topic} onClose={onClose} />
      )}
    </div>
  )
}

function OptionVisual({ option }: { option: AnswerOption }) {
  if (option.kind === 'color') return <span className="color-blob" style={{ backgroundColor: option.color }} />
  if (option.kind === 'shape') return <span className={`shape shape--${option.visual}`} />
  return <span className={`option-visual option-visual--${option.kind}`}>{option.visual}</span>
}

function CompletionCard({ topic, onClose }: { topic: LearningTopic; onClose: () => void }) {
  return (
    <div className="completion-stage">
      <Confetti />
      <div className="completion-card">
        <div className="completion-card__mascot"><PipMascot size="large" mood="celebrate" /></div>
        <div className="eyebrow"><Sparkles size={17} /> Petite mission terminée</div>
        <h1>Ton jardin a grandi !</h1>
        <p>Tu as découvert les {topic.shortTitle.toLowerCase()} et fait pousser une nouvelle fleur.</p>
        <div className="earned-stars" aria-label="Trois étoiles gagnées">
          <Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" />
        </div>
        <button className="primary-button primary-button--large" onClick={onClose}>Voir mon jardin <Leaf size={21} /></button>
      </div>
    </div>
  )
}

function Confetti() {
  return <div className="confetti" aria-hidden="true">{Array.from({ length: 18 }).map((_, index) => <i key={index} style={{ '--i': index } as React.CSSProperties} />)}</div>
}

function LevelsPage({ stars, onBack }: { stars: number; onBack: () => void }) {
  const progress = getLevelProgress(stars)

  return (
    <main className="levels-page page-shell">
      <button className="back-link" onClick={onBack}><ArrowLeft size={20} /> Retour à mon jardin</button>
      <section className="levels-hero">
        <div>
          <span className="section-kicker">Le chemin d’Awes</span>
          <h1>Les 10 niveaux du jardin</h1>
          <p>Chaque étoile fait grandir Awes. Tous les univers restent toujours accessibles.</p>
        </div>
        <div className="levels-current" aria-label={`Niveau actuel ${progress.current.number} sur 10`}>
          <span>{progress.current.emoji}</span>
          <div><small>Niveau actuel</small><strong>{progress.current.number} / 10</strong><b>{progress.current.name}</b></div>
        </div>
      </section>

      <div className="levels-overall">
        <div><span>Progression vers le prochain niveau</span><strong>{progress.next ? `${progress.starsRemaining} étoile${progress.starsRemaining > 1 ? 's' : ''} à gagner` : 'Parcours terminé !'}</strong></div>
        <div className="levels-overall__track"><i style={{ width: `${progress.percent}%` }} /></div>
      </div>

      <ol className="level-map" aria-label="Les dix niveaux d’apprentissage">
        {learningLevels.map((level) => {
          const unlocked = stars >= level.stars
          const current = level.number === progress.current.number

          return (
            <li className={`${unlocked ? 'is-unlocked' : 'is-locked'} ${current ? 'is-current' : ''}`} key={level.number} aria-label={`Niveau ${level.number}, ${level.name}, ${current ? 'niveau actuel' : unlocked ? 'débloqué' : `${level.stars} étoiles nécessaires`}`}>
              <span className="level-map__number">{level.number}</span>
              <span className="level-map__emoji" aria-hidden="true">{unlocked ? level.emoji : <LockKeyhole />}</span>
              <div>
                <small>Niveau {level.number}</small>
                <h2>{level.name}</h2>
                <p>{level.description}</p>
              </div>
              <strong className="level-map__stars"><Star size={16} fill={unlocked ? 'currentColor' : 'none'} /> {level.stars}</strong>
              {current && <span className="level-map__current"><Sparkles size={14} /> Ici !</span>}
              {unlocked && !current && <span className="level-map__done"><Check size={15} /> Débloqué</span>}
            </li>
          )
        })}
      </ol>
    </main>
  )
}

function RewardsPage({ ageGroup, progress, onBack }: { ageGroup: AgeGroup; progress: LearnerProgress; onBack: () => void }) {
  const ageConfig = getAgeGroupConfig(ageGroup)
  const flowerSymbols = ['🌷', '🌻', '🌼', '🌺', '🪻', '🌸', '🌹']
  const flowers = ageConfig.topicIds.map((id, index) => ({ topic: getTopic(id), symbol: flowerSymbols[index % flowerSymbols.length] }))
  return (
    <main className="rewards page-shell">
      <button className="back-link" onClick={onBack}><ArrowLeft size={20} /> Retour à mon jardin</button>
      <section className="rewards-hero">
        <div><span className="section-kicker">Les trésors d’Awes</span><h1>Regarde tout ce que tu as fait pousser !</h1><p>Chaque étoile représente un joli moment d’apprentissage.</p></div>
        <div className="big-star-count"><Star fill="currentColor" /><strong>{progress.stars}</strong><span>étoiles brillantes</span></div>
      </section>
      <section className="reward-layout">
        <div className="flower-garden">
          <div className="garden-sky"><span>☁️</span><span>☀️</span><span>☁️</span></div>
          <div className="garden-title"><Leaf size={20} /> Mes fleurs d’apprentissage</div>
          <div className="flower-row">
            {flowers.map(({ topic, symbol }) => { const grown = progress.completedTopics.includes(topic.id); return <div className={grown ? 'is-grown' : ''} key={topic.id}><span>{grown ? symbol : '🌱'}</span><small>{topic.shortTitle}</small></div> })}
          </div>
          <div className="garden-ground" />
        </div>
        <aside className="badge-shelf">
          <h2><Medal size={23} /> Mes badges</h2>
          <div className="badge-list">
            <div className={progress.completedTopics.length >= 1 ? 'is-earned' : ''}><Award /><span><strong>Première fleur</strong><small>Termine une aventure</small></span></div>
            <div className={progress.completedTopics.length >= 3 ? 'is-earned' : ''}><Sparkles /><span><strong>Petite abeille curieuse</strong><small>Explore trois univers</small></span></div>
            <div className={ageConfig.topicIds.every((id) => progress.completedTopics.includes(id)) ? 'is-earned' : ''}><Trophy /><span><strong>Ami du jardin</strong><small>Fais pousser toutes les fleurs du parcours</small></span></div>
          </div>
        </aside>
      </section>
    </main>
  )
}

function ParentGate({ onClose, onUnlock }: { onClose: () => void; onUnlock: () => void }) {
  const [pin, setPin] = useState('')
  const [error, setError] = useState(false)

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (pin === '2468') onUnlock()
    else {
      setError(true)
      setPin('')
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="parent-gate-title">
      <form className="parent-gate" onSubmit={submit}>
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close"><X /></button>
        <div className="gate-icon"><LockKeyhole /></div>
        <span className="section-kicker">Réservé aux adultes</span>
        <h2 id="parent-gate-title">Saisissez votre code parent</h2>
        <p>Les réglages et les progrès sont protégés derrière cette petite porte.</p>
        <input
          autoFocus
          aria-label="Code parent à quatre chiffres"
          aria-invalid={error}
          inputMode="numeric"
          maxLength={4}
          placeholder="••••"
          value={pin}
          onChange={(event) => {
            setError(false)
            setPin(event.target.value.replace(/\D/g, ''))
          }}
        />
        {error && <div className="pin-error" role="alert">Ce code ne correspond pas. Réessayez.</div>}
        <button className="primary-button" type="submit">Ouvrir l’espace parent <ChevronRight size={20} /></button>
        <small>Code du prototype : <strong>2468</strong></small>
      </form>
    </div>
  )
}

interface ParentDashboardProps {
  progress: LearnerProgress
  settings: AppSettings
  cloudSyncState: CloudSyncState
  onSettingsChange: React.Dispatch<React.SetStateAction<AppSettings>>
  onClose: () => void
}

function ParentDashboard({ progress, settings, cloudSyncState, onSettingsChange, onClose }: ParentDashboardProps) {
  const ageConfig = getAgeGroupConfig(settings.ageGroup)
  const curriculumTopics = ageConfig.topicIds.map(getTopic)
  const completedCurriculumCount = curriculumTopics.filter((topic) => progress.completedTopics.includes(topic.id)).length
  const adaptiveRecommendation = getAdaptiveRecommendation(ageConfig.topicIds, progress)
  const recommendedTopic = adaptiveRecommendation.topic
  const mastery = curriculumTopics.map((topic) => ({ topic, value: getTopicMasteryScore(progress, topic.id) }))
  return (
    <main className="parent-dashboard">
      <aside className="parent-sidebar">
        <div className="brand brand--static brand--light"><span className="brand__mark"><Leaf size={23} /></span><span>Wonder<span>Sprout</span></span></div>
        <div className="parent-profile"><span>AW</span><div><strong>Les apprentissages d’Awes</strong><small>Parcours {ageConfig.label}</small></div></div>
        <nav aria-label="Navigation de l’espace parent">
          <button className="is-active"><BarChart3 /> Vue d’ensemble</button>
          <button><BookOpen /> Apprentissages</button>
          <button><Clock3 /> Temps d’écran</button>
          <button><Settings /> Préférences</button>
          <button><ShieldCheck /> Confidentialité</button>
        </nav>
        <button className="back-to-child" onClick={onClose}><ArrowLeft size={19} /> Retour à l’espace enfant</button>
      </aside>
      <section className="parent-content">
        <header><div><span className="section-kicker">Tableau de bord parent</span><h1>Awes progresse chaque jour.</h1><p>Voici un aperçu tout en douceur de ses apprentissages cette semaine.</p></div><button className="secondary-button" onClick={onClose}>Terminer <Check size={18} /></button></header>
        <div className="metric-grid">
          <div><span className="metric-icon metric-icon--purple"><Clock3 /></span><strong>{Math.max(progress.sessions * 4, 0)} min</strong><small>Temps d’apprentissage</small></div>
          <div><span className="metric-icon metric-icon--green"><BookOpen /></span><strong>{completedCurriculumCount}</strong><small>Univers du parcours</small></div>
          <div><span className="metric-icon metric-icon--yellow"><Star /></span><strong>{progress.stars}</strong><small>Étoiles gagnées</small></div>
          <div><span className="metric-icon metric-icon--pink"><Award /></span><strong>{Math.min(progress.completedTopics.length, 3)}</strong><small>Badges obtenus</small></div>
        </div>
        <div className="parent-grid">
          <CloudAccountPanel syncState={cloudSyncState} />
          <section className="panel mastery-panel">
            <div className="panel-heading"><div><span className="section-kicker">Domaines d’apprentissage</span><h2>Ce qu’Awes explore</h2></div><span className="gentle-pill">Pas de notes, seulement des progrès</span></div>
            <div className="mastery-list">
              {mastery.map(({ topic, value }) => <div key={topic.id}><span className="mastery-emoji" style={{ background: topic.pale }}>{topic.emoji}</span><div><strong>{topic.shortTitle}</strong><span className="progress-track"><i style={{ width: `${value}%`, background: topic.color }} /></span></div><small>{getMasteryLabel(value)} · {value}%</small></div>)}
            </div>
          </section>
          <section className="panel settings-panel">
            <span className="section-kicker">Réglages de confort</span><h2>Un apprentissage adapté à Awes</h2>
            <label className="minutes-setting age-group-setting"><span><strong>Tranche d’âge</strong><small>Adapte la mission et les recommandations</small></span><select value={settings.ageGroup} onChange={(event) => onSettingsChange((current) => ({ ...current, ageGroup: event.target.value as AgeGroup }))} aria-label="Tranche d’âge du profil">{ageGroups.map((group) => <option value={group.id} key={group.id}>{group.label}</option>)}</select></label>
            <SettingToggle label="Voix, musique et sons" description="Jouer les consignes de Pip et les effets sonores" enabled={!settings.muted} onChange={(enabled) => onSettingsChange((current) => ({ ...current, muted: !enabled }))} />
            <SettingToggle label="Animations réduites" description="Utiliser des célébrations plus calmes" enabled={settings.reducedMotion} onChange={(enabled) => onSettingsChange((current) => ({ ...current, reducedMotion: enabled }))} />
            <SettingToggle label="Contraste renforcé" description="Rendre les textes et les boutons plus visibles" enabled={settings.highContrast} onChange={(enabled) => onSettingsChange((current) => ({ ...current, highContrast: enabled }))} />
            <SettingToggle label="Police de lecture adaptée" description="Utiliser des formes de lettres plus distinctes" enabled={settings.dyslexicFont} onChange={(enabled) => onSettingsChange((current) => ({ ...current, dyslexicFont: enabled }))} />
            <label className="minutes-setting"><span><strong>Temps d’apprentissage quotidien</strong><small>Le jeu en cours se termine avant la pause</small></span><select value={settings.dailyMinutes} onChange={(event) => onSettingsChange((current) => ({ ...current, dailyMinutes: Number(event.target.value) }))}><option value={10}>10 minutes</option><option value={15}>15 minutes</option><option value={20}>20 minutes</option><option value={30}>30 minutes</option></select></label>
          </section>
          <section className="panel recommendation-panel">
            <div className="recommendation-icon">{recommendedTopic.emoji}</div><div><span className="section-kicker">Suggestion adaptative · {ageConfig.label}</span><h2>Essayer « {recommendedTopic.title} »</h2><p>{adaptiveRecommendation.reason} Maîtrise actuelle : {adaptiveRecommendation.score}%.</p></div><button onClick={onClose}>Ouvrir l’espace enfant <ChevronRight size={18} /></button>
          </section>
        </div>
      </section>
    </main>
  )
}

function CloudAccountPanel({ syncState }: { syncState: CloudSyncState }) {
  const { configured, loading, session, sendMagicLink, signOut } = useAuth()
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [sending, setSending] = useState(false)

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setSending(true)
    setMessage(null)
    const error = await sendMagicLink(email)
    setSending(false)
    setMessage(error ?? 'Le lien de connexion a été envoyé. Consultez votre boîte e-mail.')
  }

  if (!configured) {
    return (
      <section className="panel cloud-panel cloud-panel--local">
        <span className="cloud-panel__icon"><CloudOff /></span>
        <div><span className="section-kicker">Sauvegarde locale</span><h2>Les progrès d’Awes sont enregistrés sur cet appareil.</h2><p>La connexion cloud sera proposée dès que le service familial sera activé.</p></div>
        <span className="cloud-status">Mode local</span>
      </section>
    )
  }

  if (loading) {
    return (
      <section className="panel cloud-panel">
        <span className="cloud-panel__icon"><RefreshCw className="is-spinning" /></span>
        <div><span className="section-kicker">Compte parent</span><h2>Vérification de votre session…</h2></div>
      </section>
    )
  }

  if (session) {
    const statusLabel = {
      local: 'Mode local',
      loading: 'Chargement…',
      syncing: 'Synchronisation…',
      synced: 'À jour',
      error: 'À réessayer',
    }[syncState]

    return (
      <section className="panel cloud-panel cloud-panel--connected">
        <span className="cloud-panel__icon"><Cloud /></span>
        <div><span className="section-kicker">Compte parent connecté</span><h2>{session.user.email}</h2><p>Le profil, les réglages et les progrès d’Awes sont synchronisés.</p></div>
        <div className="cloud-panel__actions"><span className={`cloud-status cloud-status--${syncState}`}>{syncState === 'syncing' && <RefreshCw className="is-spinning" />} {statusLabel}</span><button onClick={() => void signOut()}><LogOut /> Se déconnecter</button></div>
      </section>
    )
  }

  return (
    <section className="panel cloud-panel cloud-panel--auth">
      <span className="cloud-panel__icon"><Mail /></span>
      <div><span className="section-kicker">Synchronisation familiale</span><h2>Sauvegardez les progrès d’Awes sur tous vos appareils.</h2><p>Recevez un lien de connexion sécurisé, sans mot de passe.</p></div>
      <form onSubmit={submit}>
        <label htmlFor="parent-email">Adresse e-mail du parent</label>
        <div><input id="parent-email" type="email" required autoComplete="email" placeholder="parent@exemple.fr" value={email} onChange={(event) => setEmail(event.target.value)} /><button type="submit" disabled={sending}>{sending ? 'Envoi…' : 'Envoyer le lien'}</button></div>
        {message && <small role="status">{message}</small>}
      </form>
    </section>
  )
}

function SettingToggle({ label, description, enabled, onChange }: { label: string; description: string; enabled: boolean; onChange: (enabled: boolean) => void }) {
  return <label className="setting-toggle"><span><strong>{label}</strong><small>{description}</small></span><input type="checkbox" checked={enabled} onChange={(event) => onChange(event.target.checked)} /><i aria-hidden="true" /></label>
}
