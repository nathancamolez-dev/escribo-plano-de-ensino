"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { PlanoAulaData } from "@/types/plano-aula"
import { Heading1 } from "lucide-react"

interface ResultadoPlanoAulaProps {
  plano: PlanoAulaData
  onNovoPlano: () => void
}

export function ResultadoPlanoAula({ plano, onNovoPlano }: ResultadoPlanoAulaProps) {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header com botão */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">Seu Plano de Aula</h2>
        <Button onClick={onNovoPlano} variant="outline" size="lg">
          🔄 Gerar Novo Plano
        </Button>
      </div>

      {/* Introdução Lúdica */}
      <Card className="shadow-md">
        <CardHeader className="bg-primary/5">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎯</span>
            <CardTitle className="text-xl">Introdução Lúdica</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <div>
            <h3 className="font-semibold text-lg mb-2 text-primary">{plano.playful_introduction.title}</h3>
            <p className="text-foreground leading-relaxed">{plano.playful_introduction.description}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 pt-2">
            <div className="space-y-2">
              <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
                Materiais Necessários
              </h4>
              <ul className="space-y-1">
                {plano.playful_introduction.materials.map((material, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span className="text-foreground">{material}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Duração Estimada</h4>
              <p className="text-2xl font-bold text-primary">{plano.playful_introduction.duration_minutes} minutos</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Objetivo BNCC */}
      <Card className="shadow-md">
        <CardHeader className="bg-secondary/5">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📋</span>
            <CardTitle className="text-xl">Objetivo BNCC</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <p className="text-foreground leading-relaxed">{plano.bncc_objective}</p>
        </CardContent>
      </Card>

      {/* Passo a Passo */}
      <Card className="shadow-md">
        <CardHeader className="bg-accent/5">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📝</span>
            <CardTitle className="text-xl">Passo a Passo da Atividade</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-6">
            {plano.activity_steps.map((step) => (
              <div key={step.step} className="border-l-4 border-primary pl-4 py-2">
                <div className="flex items-start gap-3 mb-2">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {step.step}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-foreground mb-1">{step.title}</h3>
                    <p className="text-foreground leading-relaxed mb-3">{step.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <span>⏱️</span>
                        <span className="font-medium">{step.duration_minutes} min</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <span>🎒</span>
                        <span className="font-medium">{step.materials.join(", ")}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Rubrica de Avaliação */}
      <Card className="shadow-md">
        <CardHeader className="bg-chart-4/10">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⭐</span>
            <CardTitle className="text-xl">Rubrica de Avaliação</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-bold min-w-[150px]">Critério</TableHead>
                  <TableHead className="font-bold min-w-[180px]">Excelente</TableHead>
                  <TableHead className="font-bold min-w-[180px]">Bom</TableHead>
                  <TableHead className="font-bold min-w-[180px]">Satisfatório</TableHead>
                  <TableHead className="font-bold min-w-[180px]">Precisa Melhorar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {plano.evaluation_rubric.criteria.map((criterio, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{criterio.criterion}</TableCell>
                    <TableCell className="bg-secondary/10">{criterio.excellent}</TableCell>
                    <TableCell className="bg-secondary/5">{criterio.good}</TableCell>
                    <TableCell className="bg-muted/50">{criterio.satisfactory}</TableCell>
                    <TableCell className="bg-destructive/10">{criterio.needs_improvement}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Botão inferior */}
      <div className="flex justify-center pt-4">
        <Button onClick={onNovoPlano} size="lg" className="text-base">
          🔄 Gerar Novo Plano de Aula
        </Button>
      </div>
    </div>
  )
}
