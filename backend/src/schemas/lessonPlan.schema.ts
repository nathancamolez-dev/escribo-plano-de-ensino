import { z } from 'zod/v4'

export const lessonPlanInputSchema = z.object({
  subject: z.string().min(1, 'Disciplina é obrigatória'),
  grade_level: z.string().min(1, 'Ano/Série é obrigatório'),
  topic: z.string().min(1, 'Tema é obrigatório'),
  duration: z.number().min(10).max(240).optional().default(50),
  bncc_code: z.string().optional(),
  learning_objectives: z.string().optional(),
})

export const lessonPlanResponseSchema = z.object({
  id: z.uuid(),
  subject: z.string(),
  grade_level: z.string(),
  topic: z.string(),
  duration: z.number(),
  bncc_code: z.string().nullable(),
  learning_objectives: z.string().nullable(),
  playful_introduction: z.object({
    title: z.string(),
    description: z.string(),
    materials: z.array(z.string()),
    duration_minutes: z.number(),
  }),
  bncc_objective: z.string(),
  activity_steps: z.array(
    z.object({
      step: z.number(),
      title: z.string(),
      description: z.string(),
      duration_minutes: z.number(),
      materials: z.array(z.string()).optional(),
    })
  ),
  evaluation_rubric: z.object({
    criteria: z.array(
      z.object({
        criterion: z.string(),
        excellent: z.string(),
        good: z.string(),
        satisfactory: z.string(),
        needs_improvement: z.string(),
      })
    ),
  }),
  created_at: z.string(),
  updated_at: z.string(),
})

export type LessonPlanInput = z.infer<typeof lessonPlanInputSchema>
export type LessonPlanResponse = z.infer<typeof lessonPlanResponseSchema>
