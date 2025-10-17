import fastifyCors from '@fastify/cors'
import fastifySwagger from '@fastify/swagger'
import fastifySwaggerUi from '@fastify/swagger-ui'
import fastify from 'fastify'
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
} from 'fastify-type-provider-zod'
import { env } from './env'
import { lessonPlanRoutes } from './routes/lessonPlan.routes'

export const app = fastify()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.register(fastifyCors, {
  origin: env.APP_URL,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
})

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Gerador de Plano de ensinos',
      version: '1.0.0',
    },
  },
  transform: jsonSchemaTransform,
})

app.register(fastifySwaggerUi, {
  routePrefix: '/docs',
})

app.register(lessonPlanRoutes, { prefix: '/api/lesson-plans' })

app.setErrorHandler((error, request, reply) => {
  app.log.error(error)

  reply.status(error.statusCode || 500).send({
    success: false,
    error: error.message || 'Erro interno do servidor',
  })
})

app.listen({ port: 3333 }).then(() => {
  console.log('Server is running on port 3333')
})
