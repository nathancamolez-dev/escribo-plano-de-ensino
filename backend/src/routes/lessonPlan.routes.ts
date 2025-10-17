import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { z } from 'zod/v4'
import {
  lessonPlanInputSchema,
  lessonPlanResponseSchema,
} from '../schemas/lessonPlan.schema.js'
import { lessonPlanService } from '../services/lessonPlan.service.js'

export async function lessonPlanRoutes(fastify: FastifyInstance) {
  const app = fastify.withTypeProvider<ZodTypeProvider>()

  app.post(
    '/',
    {
      schema: {
        tags: ['lessonPlanGen'],
        body: lessonPlanInputSchema,
        response: {
          201: z.object({
            success: z.boolean(),
            data: lessonPlanResponseSchema,
          }),
          500: z.object({
            success: z.boolean(),
            error: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      try {
        const lessonPlan = await lessonPlanService.add(request.body)

        return reply.status(201).send({
          success: true,
          data: lessonPlan,
        })
      } catch (error: any) {
        return reply.status(500).send({
          success: false,
          error: error.message,
        })
      }
    }
  )
  app.get(
    '/:id',
    {
      schema: {
        tags: ['lessonPlanGen'],
        params: z.object({
          id: z.string().uuid(),
        }),
        response: {
          200: z.object({
            success: z.boolean(),
            data: lessonPlanResponseSchema,
          }),
          401: z.object({
            success: z.boolean(),
            error: z.string(),
          }),
          404: z.object({
            success: z.boolean(),
            error: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      try {
        const lessonPlan = await lessonPlanService.getById(request.params.id)

        return reply.send({
          success: true,
          data: lessonPlan,
        })
      } catch (error: any) {
        return reply.status(404).send({
          success: false,
          error: 'Plano não encontrado',
        })
      }
    }
  )

  app.get(
    '/',
    {
      schema: {
        tags: ['lessonPlanGen'],
        querystring: z.object({
          limit: z.coerce.number().min(1).max(100).optional().default(50),
        }),
        response: {
          200: z.object({
            success: z.boolean(),
            data: z.array(lessonPlanResponseSchema),
            count: z.number(),
          }),
          500: z.object({
            success: z.boolean(),
            error: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      try {
        const lessonPlans = await lessonPlanService.listAll(request.query.limit)

        return reply.send({
          success: true,
          data: lessonPlans,
          count: lessonPlans.length,
        })
      } catch (error: any) {
        return reply.status(500).send({
          success: false,
          error: error.message,
        })
      }
    }
  )
}
