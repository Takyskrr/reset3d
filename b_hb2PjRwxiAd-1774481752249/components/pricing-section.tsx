import { Lock, Zap } from "lucide-react"
import CTAButton from "./cta-button"

export default function PricingSection() {
  return (
    <section className="bg-secondary py-12 px-4 md:py-16 esconder">
      <div className="mx-auto max-w-lg">
        <h2 className="text-xl md:text-2xl font-bold text-center text-foreground mb-8 text-balance">
          Entrando hoje no Protocolo Restart você vai receber:
        </h2>

        <div className="bg-card border-2 border-primary rounded-2xl p-6 md:p-8">
          <div className="text-center mb-6">
            <p className="text-muted-foreground mb-2">
              De: <span className="text-red-500 line-through font-semibold">R$ 297,00</span>
            </p>
            <p className="text-muted-foreground text-lg mb-4">Por apenas...</p>
            
            <div className="flex items-center justify-center gap-1">
              <span className="text-foreground text-2xl">R$</span>
              <span className="text-primary text-6xl md:text-7xl font-bold">67</span>
              <span className="text-foreground text-2xl">,00</span>
            </div>
          </div>

          <CTAButton text="QUERO MEU ACESSO AGORA!" />

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 text-muted-foreground text-sm">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              <span>Pagamento 100% Seguro</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span>Acesso Imediato</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
