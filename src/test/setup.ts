import '@testing-library/jest-dom/vitest'

Object.defineProperty(window, 'speechSynthesis', {
  configurable: true,
  value: {
    cancel: () => undefined,
    speak: () => undefined,
  },
})

class SpeechSynthesisUtteranceMock {
  text: string
  rate = 1
  pitch = 1

  constructor(text: string) {
    this.text = text
  }
}

Object.defineProperty(window, 'SpeechSynthesisUtterance', {
  configurable: true,
  value: SpeechSynthesisUtteranceMock,
})
