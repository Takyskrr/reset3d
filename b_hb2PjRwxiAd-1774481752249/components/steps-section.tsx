export default function StepsSection() {
  const steps = [
    {
      step: "PASSO 1: REMOVER",
      description: "Nos primeiros 2-3 dias, você remove os alimentos inflamatórios. Seu corpo para de se defender e começa a desinflar. Você acorda com a barriga menos inchada, suas roupas começam a ficar mais folgadas."
    },
    {
      step: "PASSO 2: RESETAR",
      description: "Do dia 4 ao 6, você aplica o protocolo de hidratação estratégica. Seu metabolismo acelera, você tem mais energia, mais disposição. A queima de gordura se intensifica."
    },
    {
      step: "PASSO 3: TRANSFORMAR",
      description: "Do dia 7 ao 9, você vê a transformação acontecer. Você se olha no espelho e finalmente gosta do que vê. A pochete sumiu, a barriga desinchou, aquele corpo que você não reconhecia mais voltou a ser seu."
    }
  ]

  return (
    <section className="bg-background py-12 px-4 md:py-16 esconder">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-10 text-balance">
          EM APENAS 3 PASSOS É ISSO QUE VAI ACONTECER…
        </h2>

        <div className="space-y-6">
          {steps.map((item, index) => (
            <StepCard key={index} {...item} index={index + 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

function StepCard({ 
  step, 
  description, 
  index 
}: { 
  step: string
  description: string
  index: number 
}) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center gap-4 mb-4">
        <span className="bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
          {index}
        </span>
        <h3 className="text-foreground font-bold text-lg md:text-xl">{step}</h3>
      </div>
      <p className="text-muted-foreground text-base md:text-lg leading-relaxed pl-14">
        {description}
      </p>
    </div>
  )
}
