import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { AuthProvider } from './auth/AuthContext'

const renderApp = () => render(<AuthProvider><App /></AuthProvider>)

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.useRealTimers()
})

describe('WonderSprout', () => {
  it('passe de l’accueil au jardin d’apprentissage', async () => {
    const user = userEvent.setup()
    renderApp()

    expect(screen.getByRole('heading', { name: /de grandes découvertes/i })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /commencer l’aventure/i }))

    expect(screen.getByRole('heading', { name: /bonjour, awes/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /ton jardin d’apprentissage/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /animaux.*rencontre les animaux/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/niveau 1, petite graine/i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /voir les 10 niveaux/i }))
    expect(screen.getByRole('heading', { name: /les 10 niveaux du jardin/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/niveau 10, grand ami de pip/i)).toBeInTheDocument()
  })

  it('calcule le niveau à partir des étoiles enregistrées', async () => {
    localStorage.setItem('wondersprout-progress', JSON.stringify({ stars: 56, completedTopics: [], badges: [], sessions: 0 }))
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: /commencer l’aventure/i }))
    expect(screen.getByLabelText(/niveau 7, explorateur des sons/i)).toBeInTheDocument()
    expect(screen.getByText(/encore 16 étoiles pour « gardien du jardin »/i)).toBeInTheDocument()
  })

  it('adapte la mission à la tranche d’âge choisie', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.selectOptions(screen.getByLabelText(/tranche d’âge/i), '4-5')
    await user.click(screen.getByRole('button', { name: /commencer l’aventure/i }))

    expect(screen.getByText(/parcours 4–5 ans · petit explorateur/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /découvrons les a b c/i })).toBeInTheDocument()
  })

  it('affiche les matières adaptées au parcours 9–10 ans', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.selectOptions(screen.getByLabelText(/tranche d’âge/i), '9-10')
    await user.click(screen.getByRole('button', { name: /commencer l’aventure/i }))

    expect(screen.getByRole('button', { name: /fractions.*partage des formes/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /géométrie.*étudie les côtés/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /histoire.*découvre les grandes périodes/i })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /couleurs.*découvre les jolies couleurs/i })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /fractions.*partage des formes/i }))
    expect(screen.getByText(/quelle fraction représente la moitié/i)).toBeInTheDocument()
  })

  it('termine l’aventure des couleurs et gagne des étoiles', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: /commencer l’aventure/i }))
    await user.click(screen.getByRole('button', { name: /3 petits jeux couleurs/i }))

    expect(screen.getByText('Trouve le rouge.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Rouge' }))
    await user.click(screen.getByRole('button', { name: /question suivante/i }))
    expect(screen.getByText('Quel fruit est jaune ?')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /question précédente/i }))
    expect(screen.getByText('Trouve le rouge.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /question suivante/i }))
    await user.click(screen.getByRole('button', { name: 'Banane' }))
    await user.click(screen.getByRole('button', { name: /question suivante/i }))
    expect(screen.getByText('Trouve l’objet bleu.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Eau' }))
    expect(await screen.findByRole('heading', { name: /ton jardin a grandi/i }, { timeout: 2000 })).toBeInTheDocument()
    expect(screen.getByLabelText('Trois étoiles gagnées')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /voir mon jardin/i }))
    await waitFor(() => {
      const saved = JSON.parse(localStorage.getItem('wondersprout-progress') ?? '{}')
      expect(saved.mastery.colors.score).toBe(100)
      expect(saved.mastery.colors.firstTryCorrect).toBe(3)
    })
  }, 8000)

  it('recommande automatiquement la matière la plus fragile', async () => {
    const masteryValue = (score: number) => ({ score, lessonsCompleted: 1, questionsAnswered: 3, firstTryCorrect: 2, hintsUsed: 1, lastPracticedAt: '2026-08-01T10:00:00.000Z' })
    localStorage.setItem('wondersprout-progress', JSON.stringify({
      stars: 12,
      completedTopics: [],
      badges: [],
      sessions: 3,
      mastery: { colors: masteryValue(90), shapes: masteryValue(25), numbers: masteryValue(70) },
    }))
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: /commencer l’aventure/i }))

    expect(screen.getByRole('heading', { name: /découvrons les formes/i })).toBeInTheDocument()
    expect(screen.getByText(/activité guidée pour consolider cette notion/i)).toBeInTheDocument()
  })

  it('protège l’espace parent et affiche le mode de sauvegarde', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: /espace parents/i }))
    await user.type(screen.getByLabelText(/code parent à quatre chiffres/i), '2468')
    await user.click(screen.getByRole('button', { name: /ouvrir l’espace parent/i }))

    expect(screen.getByRole('heading', { name: /awes progresse chaque jour/i })).toBeInTheDocument()
    expect(await screen.findByText(/(les progrès d’awes sont enregistrés sur cet appareil|sauvegardez les progrès d’awes)/i, {}, { timeout: 2000 })).toBeInTheDocument()
  })

  it('termine le coloriage tactile et ajoute deux étoiles', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: /commencer l’aventure/i }))
    await user.click(screen.getByRole('button', { name: /coloriage fleuri/i }))

    for (const region of ['Pétale 1', 'Pétale 2', 'Pétale 3', 'Pétale 4', 'Pétale 5', 'Cœur de la fleur', 'Pot de fleurs']) {
      await user.click(screen.getByRole('button', { name: region }))
    }

    expect(await screen.findByRole('heading', { name: /bravo, awes/i }, { timeout: 2000 })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /retour au jardin/i }))
    expect(screen.getByLabelText('2 étoiles gagnées')).toBeInTheDocument()
  }, 8000)
})
