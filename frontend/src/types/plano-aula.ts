// Tipos para o formulário de entrada
export interface FormData {
  disciplina: string
  ano: string
  tema: string
  duracao: number
  codigoBncc: string
  objetivos: string
}

// Tipos para o plano de aula gerado
export interface PlayfulIntroduction {
  title: string
  description: string
  materials: string[]
  duration_minutes: number
}

export interface ActivityStep {
  step: number
  title: string
  description: string
  duration_minutes: number
  materials: string[]
}

export interface EvaluationCriterion {
  criterion: string
  excellent: string
  good: string
  satisfactory: string
  needs_improvement: string
}

export interface EvaluationRubric {
  criteria: EvaluationCriterion[]
}

export interface PlanoAulaData {
  playful_introduction: PlayfulIntroduction
  bncc_objective: string
  activity_steps: ActivityStep[]
  evaluation_rubric: EvaluationRubric
}
