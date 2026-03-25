import CTAButton from "./cta-button"

export default function MethodSection() {
  return (
    <section className="bg-background py-12 px-4 md:py-16 esconder">
      <div className="mx-auto max-w-2xl">
        <div className="text-center mb-10">
          <p className="text-muted-foreground text-sm mb-2">(Sim, essa sou eu ANTES)</p>
          <p className="text-foreground text-base md:text-lg mb-4">
            Meu nome é Isadora e durante anos eu vi mulheres exatamente como você sofrendo. 
            Mulheres frustradas, cansadas, desesperadas.
          </p>
          <p className="text-foreground text-base md:text-lg mb-4">
            Mulheres que <strong>tentavam tudo e nada funcionava.</strong>
          </p>
          <p className="text-foreground text-base md:text-lg mb-4">
            Na verdade, eu <strong>PASSEI por isso.</strong>
          </p>
          <p className="text-muted-foreground text-base md:text-lg mb-4">
            Mesmo contando calorias, indo pra academia, me enchendo de suplementos caros…
          </p>
          <p className="text-muted-foreground text-base md:text-lg mb-4">
            Então eu comecei a estudar…
          </p>
          <p className="text-foreground text-base md:text-lg font-semibold mb-6">
            Me aprofundei por anos, estudei mais de 800 pesquisas científicas e descobri uma coisa que mudou tudo:
          </p>
        </div>

        <div className="bg-primary/10 border border-primary/30 rounded-lg p-6 mb-8">
          <h3 className="text-xl md:text-2xl font-bold text-primary text-center mb-4">
            O Protocolo Restart
          </h3>
          <p className="text-foreground text-center text-base md:text-lg">
            É um reset metabólico que ativa seu corpo para fazer o que ele realmente nasceu para fazer: 
            <strong> queimar gordura como energia.</strong>
          </p>
        </div>

        <p className="text-muted-foreground text-base md:text-lg text-center mb-8">
          Diferente de tudo que você já tentou, o Restart combina dois elementos poderosos:
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <MethodCard 
            title="Remoção de alimentos inflamatórios"
            description="Você vai descobrir quais são os 8 alimentos que você come todos os dias e que estão travando seu metabolismo"
          />
          <MethodCard 
            title="Hidratação estratégica"
            description="Um protocolo científico de como beber água (timing, qualidade, quantidade) que acelera seu metabolismo em até 30%"
          />
        </div>

        <div className="text-center mb-8 space-y-2">
          <p className="text-muted-foreground text-base md:text-lg">
            Mesmo que você <strong className="text-foreground">nunca tenha feito isso antes…</strong>
          </p>
          <p className="text-muted-foreground text-base md:text-lg">
            Mesmo que você <strong className="text-foreground">não saiba por onde começar…</strong>
          </p>
          <p className="text-muted-foreground text-base md:text-lg">
            Mesmo que você já tenha tentado mil coisas e <strong className="text-foreground">nada funcionou…</strong>
          </p>
        </div>

        <p className="text-foreground text-lg md:text-xl text-center font-semibold mb-4">
          O Restart foi feito especificamente para mulheres exatamente como você.
        </p>
        
        <p className="text-muted-foreground text-base md:text-lg text-center mb-8">
          Porque aqui dentro eu coloquei <strong className="text-foreground">TODO o conhecimento que adquiri</strong> estudando centenas de pesquisas científicas e aplicando com <strong className="text-foreground">20 mil mulheres reais….</strong>
        </p>

        <p className="text-muted-foreground text-center text-base mb-8">
          Mas não acredite apenas no que eu estou falando…
        </p>
      </div>
    </section>
  )
}

function MethodCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h4 className="text-lg font-bold text-primary mb-3">{title}</h4>
      <p className="text-muted-foreground text-base">{description}</p>
    </div>
  )
}
