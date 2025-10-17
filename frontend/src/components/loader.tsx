export function Loader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <div className="relative">
        {/* Spinner animado */}
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />

        {/* Ícone central */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl animate-pulse">✨</span>
        </div>
      </div>

      <div className="text-center space-y-2 max-w-md">
        <h3 className="text-xl font-semibold text-foreground">Gerando seu plano de aula personalizado...</h3>
        <p className="text-muted-foreground">
          Estamos criando uma experiência de aprendizagem incrível para seus alunos
        </p>
      </div>

      {/* Indicadores de progresso */}
      <div className="flex gap-2">
        <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
        <div className="w-2 h-2 rounded-full bg-secondary animate-bounce" style={{ animationDelay: "150ms" }} />
        <div className="w-2 h-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  )
}
