export type GuideStep = {
  title: string
  detail: string
}

export type Guide = {
  slug: string
  title: string
  shortTitle: string
  eyebrow: string
  summary: string
  cardBlurb: string
  prevention: string[]
  warningSigns: string[]
  steps: GuideStep[]
  notes: string[]
}

export type QuizQuestion = {
  prompt: string
  choices: string[]
  correctIndex: number
  explanation: string
  takeaway: string
}

export type AgeGroup = 'infant' | 'toddler'

export type EmergencyTopic = {
  slug: string
  title: string
  prompt: string
  urgency: string
  steps: GuideStep[]
  prepPath: string
  extra?: string
}
