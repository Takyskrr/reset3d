import { CheckCircleIcon } from "lucide-react"
import Image from "next/image"
import CTAButton from "./cta-button"

export default function AuthorSection() {
  const achievements = [
    { text: "Ajudei mais ", highlight: "20 mil mulheres", suffix: " já aplicaram o Protocolo Restart" },
    { text: "", highlight: "Milhares de relatos", suffix: " diários no meu Instagram" },
    { text: "", highlight: "95% de taxa de sucesso", suffix: " em 9 dias" },
    { text: "Mulheres transformadas em suas ", highlight: "vidas pessoais e profissionais", suffix: "" }
  ]

  return (
    <section className="bg-background py-12 px-4 md:py-16 esconder">
      <div className="mx-auto max-w-3xl">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1 space-y-4">
            {/* Professional photo */}
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7234d837-QoEm7hcdhXwBwCtLXFc0uevAs5xi5q.webp"
                alt="Isadora Nogueira"
                fill
                className="object-cover"
              />
            </div>
            {/* Instagram profile */}
            <div className="relative rounded-xl overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/117ebd90-8Pmnitu2efUW3Tdi1PZeSPwJP9xRWr.webp"
                alt="Perfil do Instagram de Isadora Nogueira - 2,6 milhões de seguidores"
                width={600}
                height={200}
                className="w-full h-auto"
              />
            </div>
          </div>
          
          <div className="order-1 md:order-2">
            <p className="text-foreground text-base md:text-lg mb-4">
              <strong>Meu nome é Isadora Nogueira.</strong>
            </p>
            <p className="text-muted-foreground text-base md:text-lg mb-4">
              Sou especialista em hábitos saudáveis e formada tecnicamente em especialização na área da saúde.
            </p>
            <p className="text-muted-foreground text-base md:text-lg mb-4">
              Hoje tenho mais de <strong className="text-foreground">2M de seguidores no Instagram</strong> onde diariamente eu compartilho informações importantes que poucas pessoas tem coragem de revelar sobre emagrecimento saudável.
            </p>
            <p className="text-muted-foreground text-base md:text-lg mb-4">
              Por isso, sou conhecida justamente por ser <strong className="text-foreground">a maior inimiga daqueles {"\"nutrizinhos\""} de instagram</strong> que te empurram balanças e contagem de calorias bestas a todo custo.
            </p>
            <p className="text-muted-foreground text-base md:text-lg">
              Foi justamente pra reverter esse tipo de desinformação que eu decidi ficar do lado <strong className="text-foreground">SAUDÁVEL</strong>, e, graças a isso, hoje eu já:
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-3">
          {achievements.map((item, index) => (
            <div key={index} className="flex items-center gap-3 bg-card border border-border rounded-lg p-4">
              <CheckCircleIcon className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="text-muted-foreground">
                {item.text}<strong className="text-foreground">{item.highlight}</strong>{item.suffix}
              </span>
            </div>
          ))}
        </div>

        <p className="text-foreground text-center text-lg md:text-xl mt-8 mb-8">
          Hoje, meu objetivo é simples: <strong>Ajudar você a entender que o problema não é você.</strong> E que existe uma forma natural, saudável e definitiva de emagrecer.
        </p>

        <CTAButton text="QUERO MEU ACESSO AGORA!" />
      </div>
    </section>
  )
}
