'use client'

import { useState } from 'react'
import { FormularioPlanoAula } from '@/components/formulario-plano-aula'
import { Loader } from '@/components/loader'
import { ResultadoPlanoAula } from '@/components/resultado-plano-aula'
import type { FormData, PlanoAulaData } from '@/types/plano-aula'

const API_URL = process.env.NEXT_PUBLIC_API_URL

export default function Home() {
  const [estado, setEstado] = useState<
    'formulario' | 'carregando' | 'resultado' | 'erro'
  >('formulario')
  const [planoGerado, setPlanoGerado] = useState<PlanoAulaData | null>(null)
  const [mensagemErro, setMensagemErro] = useState<string>('')

  async function handleGerarPlano(formData: FormData) {
    setEstado('carregando')
    setMensagemErro('')

    try {
      const payload = {
        subject: formData.disciplina,
        grade_level: formData.ano,
        topic: formData.tema,
        duration: formData.duracao,
        bncc_code: formData.codigoBncc || undefined,
        learning_objectives: formData.objetivos || undefined,
      }

      const response = await fetch(`${API_URL}/api/lesson-plans`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || 'Erro ao gerar plano de aula')
      }

      const result = await response.json()

      setPlanoGerado(result.data)
      setEstado('resultado')
    } catch (error: any) {
      console.error('Erro ao gerar plano:', error)
      setMensagemErro(
        error.message ||
          'Ocorreu um erro ao gerar o plano de aula. Por favor, tente novamente.'
      )
      setEstado('erro')
    }
  }

  function handleNovoPlano() {
    setEstado('formulario')
    setPlanoGerado(null)
    setMensagemErro('')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        {estado === 'formulario' && (
          <FormularioPlanoAula onSubmit={handleGerarPlano} />
        )}

        {estado === 'carregando' && <Loader />}

        {estado === 'erro' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6 mb-6">
              <p className="text-destructive text-center font-medium">
                {mensagemErro}
              </p>
            </div>
            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleNovoPlano}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                Tentar Novamente
              </button>
            </div>
          </div>
        )}

        {estado === 'resultado' && planoGerado && (
          <ResultadoPlanoAula
            plano={planoGerado}
            onNovoPlano={handleNovoPlano}
          />
        )}
      </main>
    </div>
  )
}
