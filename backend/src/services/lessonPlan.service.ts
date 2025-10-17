import { model } from '../lib/gemini.js'
import { supabase } from '../lib/supabase.js'
import type { LessonPlanInput } from '../schemas/lessonPlan.schema.js'

export const lessonPlanService = {
  async add(data: LessonPlanInput) {
    const generated = await this.generateWithAI(data)

    const { data: saved, error } = await supabase
      .from('lesson_plans')
      .insert({
        subject: data.subject,
        grade_level: data.grade_level,
        topic: data.topic,
        duration: data.duration,
        bncc_code: data.bncc_code,
        learning_objectives: data.learning_objectives,
        playful_introduction: generated.playful_introduction,
        bncc_objective: generated.bncc_objective,
        activity_steps: generated.activity_steps,
        evaluation_rubric: generated.evaluation_rubric,
      })
      .select()
      .single()

    if (error) throw error
    return saved
  },

  async generateWithAI(input: LessonPlanInput) {
    const prompt = `Você é um assistente especializado em educação brasileira e BNCC. Gere um plano de aula completo em JSON válido.

INFORMAÇÕES:
- Disciplina: ${input.subject}
- Ano: ${input.grade_level}
- Tema: ${input.topic}
- Duração: ${input.duration} minutos
${input.bncc_code ? `- BNCC: ${input.bncc_code}` : ''}
${input.learning_objectives ? `- Objetivos: ${input.learning_objectives}` : ''}

Retorne APENAS um objeto JSON válido com esta estrutura:
{
  "playful_introduction": {
    "title": "string",
    "description": "string", 
    "materials": ["array de strings"],
    "duration_minutes": number
  },
  "bncc_objective": "string",
  "activity_steps": [
    {
      "step": number,
      "title": "string",
      "description": "string",
      "duration_minutes": number,
      "materials": ["array de strings"]
    }
  ],
  "evaluation_rubric": {
    "criteria": [
      {
        "criterion": "string",
        "excellent": "string",
        "good": "string",
        "satisfactory": "string",
        "needs_improvement": "string"
      }
    ]
  }
}`

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 3000,
        responseMimeType: 'application/json',
      },
    })

    const text = result.response.text()

    let cleanText = text.trim()
    cleanText = cleanText.replace(/```\n?/g, '')
    cleanText = cleanText.trim()

    console.log('JSON recebido:', cleanText.substring(0, 300))

    const parsed = JSON.parse(cleanText)
    return parsed
  },

  async getById(id: string) {
    const { data, error } = await supabase
      .from('lesson_plans')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  async listAll(limit = 50) {
    const { data, error } = await supabase
      .from('lesson_plans')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) throw error
    return data
  },
}
