import { CheckCircleIcon, Gift } from "lucide-react"

export default function BonusSection() {
  return (
    <section className="bg-background py-12 px-4 md:py-16 esconder">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-10 text-balance">
          O QUE VOCÊ VAI TERÁ ACESSO NO COMBO MAGRA PRA SEMPRE?
        </h2>

        <div className="space-y-8">
          {/* Bonus 1 */}
          <BonusCard 
            number={1}
            title="GUIA DO JEJUM ANTI-INFLAMATÓRIO"
            originalPrice="R$ 267,00"
            description="Você já deve ter ouvido falar de jejum intermitente. Mas o que você provavelmente não sabe é que fazer jejum do jeito errado pode te fazer engordar. É por isso que eu criei esse guia exclusivo. Nele você vai aprender como usar o jejum de forma estratégica sem passar fome."
            features={[
              "O protocolo de jejum anti-inflamatório (diferente de tudo que você já ouviu falar)",
              "Como o jejum desliga os gatilhos inflamatórios e acelera a queima de gordura",
              "O que você pode consumir e o que não pode durante o jejum (a maioria das pessoas erra aqui)",
              "Uma ferramenta prática onde você digita qualquer medicamento ou alimento e ela te diz se quebra ou não quebra seu jejum",
              "Um timer do jejum para você acompanhar sua evolução em tempo real"
            ]}
            footnote="É literalmente como ter um nutricionista no seu bolso 24 horas por dia."
          />

          {/* Bonus 2 */}
          <BonusCard 
            number={2}
            title="DESAFIO ZERO AÇÚCAR"
            originalPrice="R$ 147,00"
            description="O açúcar é o maior vilão da inflamação. E sabe o pior? Ele está escondido em absolutamente tudo. No molho de tomate. No pão. No tempero pronto. Na bolacha integral. Até em alimentos que parecem saudáveis. Por isso eu criei o Desafio Zero Açúcar."
            features={[
              "Descobrir quais produtos do mercado têm açúcar escondido (você vai se surpreender)",
              "Encontrar alternativas saudáveis para substituir cada um deles",
              "Aprender a ler rótulos e identificar açúcares disfarçados",
              "Ter acesso a um ebook gigantesco com 100+ receitas zero açúcar para você não ficar passando vontade"
            ]}
            footnote="É como ter um manual de identificação de açúcar escondido na sua mão."
          />

          {/* Bonus 3 */}
          <BonusCard 
            number={3}
            title="PRESENTE SURPRESA"
            originalPrice="Incrível!"
            description="Todas nós gostamos de receber surpresas, né? Eu tenho algo muito especial que pode te ajudar a potencializar ainda mais seus resultados. Quando você entra no programa hoje, você vai receber um presente surpresa que vai te ajudar a manter o foco, a motivação e os resultados para sempre."
            features={[]}
            footnote="Não é um livro. Não é um curso. Não é absolutamente nada do que você está pensando. Na verdade, eu imagino que você ficará surpresa. Você só vai descobrir quando entrar no programa."
          />
        </div>
      </div>
    </section>
  )
}

function BonusCard({
  number,
  title,
  originalPrice,
  description,
  features,
  footnote
}: {
  number: number
  title: string
  originalPrice: string
  description: string
  features: string[]
  footnote: string
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 md:p-8">
      <div className="flex items-center gap-3 mb-4">
        <Gift className="w-8 h-8 text-accent" />
        <span className="text-accent font-bold text-xl">BÔNUS #{number}:</span>
      </div>
      
      <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">{title}</h3>
      
      <p className="text-muted-foreground mb-4">
        <span className="font-semibold">Valor: </span>
        <span className="line-through">{originalPrice}</span>
      </p>
      
      <p className="text-muted-foreground text-base md:text-lg mb-6 leading-relaxed">
        {description}
      </p>

      {features.length > 0 && (
        <div className="space-y-3 mb-6">
          <p className="text-foreground font-semibold">Você vai descobrir:</p>
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <CheckCircleIcon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span className="text-muted-foreground text-base">{feature}</span>
            </div>
          ))}
        </div>
      )}

      <p className="text-muted-foreground italic mb-4">{footnote}</p>
      
      <p className="text-accent font-semibold">
        Quando você <strong>SE INSCREVER AGORA VAI RECEBER DE GRAÇA!</strong>
      </p>
    </div>
  )
}
