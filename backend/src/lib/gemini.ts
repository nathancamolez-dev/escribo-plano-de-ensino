import { GoogleGenerativeAI } from '@google/generative-ai'
import { env } from '../env'

export const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY)
export const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' })
