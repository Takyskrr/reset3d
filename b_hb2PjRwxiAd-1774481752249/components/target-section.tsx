import { CheckCircleIcon } from "lucide-react"

export default function TargetSection() {
  const targets = [
    "Você é uma mulher que já tentou de tudo e nada funcionou",
    "Você tem uma pochete teimosa que não sai de jeito nenhum",
    "Você quer emagrecer rápido (em dias, não em meses)",
    "Você quer resultados definitivos sem efeito rebote"
  ]

  return (
    <section className="bg-secondary py-12 px-4 md:py-16 esconder">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-10 text-balance">
          O Restart é PARA você se:
        </h2>

        <div className="space-y-4">
          {targets.map((item, index) => (
            <div key={index} className="flex items-center gap-4 bg-card border border-border rounded-lg p-4">
              <CheckCircleIcon className="w-6 h-6 text-primary flex-shrink-0" />
              <span className="text-foreground text-base md:text-lg">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
