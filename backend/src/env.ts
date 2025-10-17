import z from 'zod'

const schemaEnv = z.object({
  APP_URL: z.string(),
  SUPABASE_URL: z.string(),
  SUPABASE_KEY: z.string(),
  GEMINI_API_KEY: z.string(),
})

export const env = schemaEnv.parse(process.env)
