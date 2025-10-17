export interface LessonPlanInput {
  subject: string
  grade_level: string
  topic: string
  duration?: number
  bncc_code?: string
  learning_objectives?: string
}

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
  materials?: string[]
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

export interface LessonPlanGenerated {
  playful_introduction: PlayfulIntroduction
  bncc_objective: string
  activity_steps: ActivityStep[]
  evaluation_rubric: EvaluationRubric
}

export interface LessonPlanResponse extends LessonPlanInput {
  id: string
  playful_introduction: PlayfulIntroduction
  bncc_objective: string
  activity_steps: ActivityStep[]
  evaluation_rubric: EvaluationRubric
  created_at: string
}
