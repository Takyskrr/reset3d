export default function DifferentialsSection() {
  const differentials = [
    {
      number: "01",
      title: "Trata a causa real (inflamação), não apenas o sintoma (peso).",
      description: "É por isso que funciona de verdade e sem efeito rebote."
    },
    {
      number: "02",
      title: "É baseado em ciência.",
      description: "Estudos publicados em revistas científicas com mais de 800 citações comprovam que a inflamação crônica é o real culpado da obesidade."
    },
    {
      number: "03",
      title: "É adaptado para a realidade das mulheres modernas.",
      description: "Não precisa de tempo livre, não precisa de ingredientes caros, não precisa de sofrimento."
    },
    {
      number: "04",
      title: "Ativa o metabolismo em apenas 9 dias.",
      description: "É o único protocolo no Brasil que entrega resultados tão rápido."
    }
  ]

  return (
    <section className="bg-background py-12 px-4 md:py-16 esconder">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-10 text-balance">
          Por que o Protocolo Restart é diferente de TUDO que você já viu
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {differentials.map((item) => (
            <DifferentialCard key={item.number} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}

function DifferentialCard({ 
  number, 
  title, 
  description 
}: { 
  number: string
  title: string
  description: string 
}) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex gap-4 items-start">
        <span className="text-primary font-semibold text-xl flex-shrink-0">
          {number}
        </span>
        <div>
          <h3 className="text-foreground font-semibold text-lg mb-2 leading-tight">
            {title}
          </h3>
          <p className="text-muted-foreground text-base leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}
