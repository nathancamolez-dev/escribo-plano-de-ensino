'use client'

import type React from 'react'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import type { FormData } from '@/types/plano-aula'

interface FormularioPlanoAulaProps {
  onSubmit: (data: FormData) => void
}

const DISCIPLINAS = [
  'Matemática',
  'Português',
  'Ciências',
  'História',
  'Geografia',
  'Artes',
  'Educação Física',
]

const ANOS = [
  '1º ano',
  '2º ano',
  '3º ano',
  '4º ano',
  '5º ano',
  '6º ano',
  '7º ano',
  '8º ano',
  '9º ano',
]

export function FormularioPlanoAula({ onSubmit }: FormularioPlanoAulaProps) {
  const [formData, setFormData] = useState<FormData>({
    disciplina: '',
    ano: '',
    tema: '',
    duracao: 50,
    codigoBncc: '',
    objetivos: '',
  })

  const [erros, setErros] = useState<Partial<Record<keyof FormData, string>>>(
    {}
  )

  function validarFormulario(): boolean {
    const novosErros: Partial<Record<keyof FormData, string>> = {}

    if (!formData.disciplina) {
      novosErros.disciplina = 'Selecione uma disciplina'
    }

    if (!formData.ano) {
      novosErros.ano = 'Selecione um ano/série'
    }

    if (!formData.tema.trim()) {
      novosErros.tema = 'Digite o tema da aula'
    }

    if (formData.duracao < 10 || formData.duracao > 240) {
      novosErros.duracao = 'A duração deve estar entre 10 e 240 minutos'
    }

    setErros(novosErros)
    return Object.keys(novosErros).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (validarFormulario()) {
      onSubmit(formData)
    }
  }

  return (
    <Card className="max-w-3xl mx-auto shadow-lg">
      <CardHeader className="space-y-2">
        <CardTitle className="text-2xl text-center text-balance">
          Criar Novo Plano de Aula
        </CardTitle>
        <CardDescription className="text-center text-balance">
          Preencha os campos abaixo para gerar um plano de aula personalizado e
          alinhado à BNCC
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Disciplina */}
          <div className="space-y-2">
            <Label htmlFor="disciplina" className="text-base font-medium">
              Disciplina <span className="text-destructive">*</span>
            </Label>
            <Select
              value={formData.disciplina}
              onValueChange={value =>
                setFormData({ ...formData, disciplina: value })
              }
            >
              <SelectTrigger
                id="disciplina"
                className={erros.disciplina ? 'border-destructive' : ''}
              >
                <SelectValue placeholder="Selecione a disciplina" />
              </SelectTrigger>
              <SelectContent>
                {DISCIPLINAS.map(disciplina => (
                  <SelectItem key={disciplina} value={disciplina}>
                    {disciplina}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {erros.disciplina && (
              <p className="text-sm text-destructive">{erros.disciplina}</p>
            )}
          </div>

          {/* Ano/Série */}
          <div className="space-y-2">
            <Label htmlFor="ano" className="text-base font-medium">
              Ano/Série <span className="text-destructive">*</span>
            </Label>
            <Select
              value={formData.ano}
              onValueChange={value => setFormData({ ...formData, ano: value })}
            >
              <SelectTrigger
                id="ano"
                className={erros.ano ? 'border-destructive' : ''}
              >
                <SelectValue placeholder="Selecione o ano/série" />
              </SelectTrigger>
              <SelectContent>
                {ANOS.map(ano => (
                  <SelectItem key={ano} value={ano}>
                    {ano}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {erros.ano && (
              <p className="text-sm text-destructive">{erros.ano}</p>
            )}
          </div>

          {/* Tema da Aula */}
          <div className="space-y-2">
            <Label htmlFor="tema" className="text-base font-medium">
              Tema da Aula <span className="text-destructive">*</span>
            </Label>
            <Input
              id="tema"
              type="text"
              placeholder="Ex: Frações e suas representações"
              value={formData.tema}
              onChange={e => setFormData({ ...formData, tema: e.target.value })}
              className={erros.tema ? 'border-destructive' : ''}
            />
            {erros.tema && (
              <p className="text-sm text-destructive">{erros.tema}</p>
            )}
          </div>

          {/* Duração */}
          <div className="space-y-2">
            <Label htmlFor="duracao" className="text-base font-medium">
              Duração (minutos)
            </Label>
            <Input
              id="duracao"
              type="number"
              min="10"
              max="240"
              value={formData.duracao}
              onChange={e =>
                setFormData({
                  ...formData,
                  duracao: Number.parseInt(e.target.value) || 50,
                })
              }
              className={erros.duracao ? 'border-destructive' : ''}
            />
            {erros.duracao && (
              <p className="text-sm text-destructive">{erros.duracao}</p>
            )}
            <p className="text-sm text-muted-foreground">
              Tempo estimado da aula (entre 10 e 240 minutos)
            </p>
          </div>

          {/* Código BNCC */}
          <div className="space-y-2">
            <Label htmlFor="codigoBncc" className="text-base font-medium">
              Código BNCC{' '}
              <span className="text-muted-foreground text-sm">(opcional)</span>
            </Label>
            <Input
              id="codigoBncc"
              type="text"
              placeholder="Ex: EF04MA09"
              value={formData.codigoBncc}
              onChange={e =>
                setFormData({ ...formData, codigoBncc: e.target.value })
              }
            />
            <p className="text-sm text-muted-foreground">
              Código da habilidade da Base Nacional Comum Curricular
            </p>
          </div>

          {/* Objetivos de Aprendizagem */}
          <div className="space-y-2">
            <Label htmlFor="objetivos" className="text-base font-medium">
              Objetivos de Aprendizagem{' '}
              <span className="text-muted-foreground text-sm">(opcional)</span>
            </Label>
            <Textarea
              id="objetivos"
              placeholder="Descreva os objetivos que você espera alcançar com esta aula..."
              value={formData.objetivos}
              onChange={e =>
                setFormData({ ...formData, objetivos: e.target.value })
              }
              rows={4}
              className="resize-none"
            />
          </div>

          {/* Botão Submit */}
          <Button
            type="submit"
            size="lg"
            className="w-full text-base font-semibold"
          >
            ✨ Gerar Plano de Aula
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            <span className="text-destructive">*</span> Campos obrigatórios
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
