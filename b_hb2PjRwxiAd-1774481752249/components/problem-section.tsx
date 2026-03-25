import { CheckIcon } from "lucide-react"

export default function ProblemSection() {
  return (
    <section className="bg-background py-12 px-4 md:py-16 esconder">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-6 text-balance">
          Até quando você vai continuar nesse ciclo infernal?
        </h2>
        
        <p className="text-muted-foreground text-center mb-8 text-base md:text-lg">
          Você já deve ter ouvido a mesma história repetida mil vezes:
        </p>
        
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <p className="italic text-muted-foreground text-base md:text-lg mb-3">
            {'"Coma menos e se exercite mais"'}
          </p>
          <p className="italic text-muted-foreground text-base md:text-lg">
            {'"Fecha a boca, treine, tenha disciplina."'}
          </p>
        </div>
        
        <p className="text-foreground text-center text-base md:text-lg mb-8">
          Mas deixa eu te fazer uma pergunta bem sincera:
        </p>
        
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <p className="text-foreground text-center text-lg md:text-xl font-semibold">
            Se fosse tão simples assim, por que você já tentou tantas vezes e nada funcionou?
          </p>
        </div>
        
        {/* Pain Points */}
        <div className="space-y-6 mb-8">
          <PainPoint 
            text="Você se mata de fome, come salada, vai para a academia, sofre, passa vontade…"
            highlight="e na semana seguinte o peso volta todo de novo."
          />
          <PainPoint 
            text=""
            highlight="Aquela pochete teimosa continua ali, não sai de jeito nenhum."
          />
          <PainPoint 
            text=""
            highlight="Aquela barriga inchada que parece que você está grávida de 6 meses, mesmo sem estar, continua lá."
          />
        </div>
        
        <h3 className="text-xl md:text-2xl font-bold text-center text-foreground mb-4">
          E o pior: você se sente culpada
        </h3>
        <p className="text-lg md:text-xl text-center text-muted-foreground mb-8">
          como se o problema fosse sua falta de disciplina.
        </p>
        
        {/* Things already tried */}
        <div className="bg-card border border-border rounded-lg p-6">
          <p className="font-bold text-foreground mb-4">Você já gastou dinheiro com:</p>
          <ul className="space-y-3">
            <ListItem text="Nutricionistas que te dão cardápios impossíveis de seguir" />
            <ListItem text="Suplementos caríssimos que não fazem diferença nenhuma" />
            <ListItem text="Dietas restritivas que te deixam miserável" />
            <ListItem text="Academias onde você se mata de treinar" />
            <ListItem text="Soluções que prometem milagres mas entregam frustração" />
          </ul>
        </div>
      </div>
    </section>
  )
}

function PainPoint({ text, highlight }: { text: string; highlight: string }) {
  return (
    <div className="bg-card border border-border rounded-lg p-5">
      <p className="text-muted-foreground text-base md:text-lg">
        {text} <strong className="text-foreground">{highlight}</strong>
      </p>
    </div>
  )
}

function ListItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="text-primary mt-1 flex-shrink-0">
        <CheckIcon className="w-5 h-5" />
      </span>
      <span className="text-muted-foreground">{text}</span>
    </li>
  )
}
