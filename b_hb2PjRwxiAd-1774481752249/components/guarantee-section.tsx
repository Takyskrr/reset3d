import { CheckIcon, Shield } from "lucide-react"
import CTAButton from "./cta-button"

export default function GuaranteeSection() {
  const reasons = [
    { text: "Porque eu já vi isso funcionar com ", highlight: "20 mil mulheres DIFERENTES." },
    { text: "Porque eu sou contra atalhos perigosos como ", highlight: "Ozempic, Wegovy e Mounjaro", suffix: " usados da forma errada." },
    { text: "Porque eu acredito que você merece emagrecer de uma forma ", highlight: "natural, saudável e principalmente definitiva." }
  ]

  return (
    <section className="bg-secondary py-12 px-4 md:py-16 esconder">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8 text-balance">
          Garantia Incondicional de 7 Dias - Você Não Tem Nada a Perder!
        </h2>

        <div className="flex justify-center mb-8">
          <div className="bg-primary/20 rounded-full p-6">
            <Shield className="w-16 h-16 text-primary" />
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 md:p-8">
          <p className="text-foreground font-semibold text-lg mb-4">Aqui está como funciona:</p>
          
          <p className="text-muted-foreground text-base md:text-lg mb-4">
            Se você entrar no Protocolo Restart hoje e, nos próximos 7 dias, você não gostar do protocolo, <strong className="text-foreground">você pede seu dinheiro de volta.</strong> Sem perguntas. Sem complicações. Sem julgamentos.
          </p>
          
          <p className="text-foreground font-bold text-lg mb-6">
            Você não tem absolutamente nada a perder.
          </p>

          <p className="text-foreground font-semibold mb-4">Porque eu sou tão confiante?</p>

          <div className="space-y-3 mb-8">
            {reasons.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckIcon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">
                  {item.text}<strong className="text-foreground">{item.highlight}</strong>{item.suffix || ""}
                </span>
              </div>
            ))}
          </div>

          <CTAButton text="QUERO MEU ACESSO AGORA!" />
        </div>
      </div>
    </section>
  )
}
