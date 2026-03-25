import { CheckIcon } from "lucide-react"

export default function IncludesSection() {
  const includes = [
    {
      title: "Os 8 Alimentos Inflamatórios",
      description: "Descubra exatamente quais alimentos estão travando seu metabolismo (e você provavelmente come pelo menos 3 deles todos os dias)"
    },
    {
      title: "O Protocolo de Hidratação Estratégica",
      description: "Aprenda a beber água do jeito certo para acelerar seu metabolismo em até 30%"
    },
    {
      title: "Passo a Passo dos 9 Dias",
      description: "Um guia completo e detalhado do que fazer em cada dia para não ficar perdida"
    },
    {
      title: "Como Comer Comida de Verdade",
      description: "Receitas e cardápios com comida gostosa que desinfla seu corpo"
    },
    {
      title: "A Ciência por Trás da Inflamação",
      description: "Entenda finalmente por que você não conseguia emagrecer (e por que agora vai conseguir)"
    }
  ]

  return (
    <section className="bg-secondary py-12 px-4 md:py-16 esconder">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-10 text-balance">
          Em outras palavras... dentro do Protocolo Restart você terá:
        </h2>

        <div className="space-y-4">
          {includes.map((item, index) => (
            <IncludeItem key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}

function IncludeItem({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-card border border-border rounded-lg p-5">
      <div className="flex items-start gap-4">
        <span className="bg-primary/20 text-primary rounded-full p-2 flex-shrink-0">
          <CheckIcon className="w-5 h-5" />
        </span>
        <div>
          <h3 className="text-foreground font-semibold text-lg mb-1">{title}</h3>
          <p className="text-muted-foreground text-base">{description}</p>
        </div>
      </div>
    </div>
  )
}
