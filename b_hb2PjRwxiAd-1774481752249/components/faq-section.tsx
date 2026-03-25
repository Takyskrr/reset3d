"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import CTAButton from "./cta-button"

const faqs = [
  {
    question: "Preciso fazer exercício enquanto faço o Protocolo Restart?",
    answer: "Não. O foco é 100% em alimentação e hidratação. Você não precisa se exercitar 2 horas por dia. Se você quiser fazer exercício leve, pode, mas não é obrigatório."
  },
  {
    question: "Vou passar fome?",
    answer: "Não. Você vai comer comida de verdade, comida gostosa, comida que nutre. Você não vai sofrer. Eu prometo."
  },
  {
    question: "Vou precisar de suplementos caros?",
    answer: "Não. Tudo que você precisa você encontra em qualquer mercado. Não precisa de alimentos exóticos ou caros."
  },
  {
    question: "Já tentei tudo e nada funcionou. Será que vai funcionar comigo?",
    answer: "Sim. Porque você nunca tinha tratado a causa real (inflamação). Você estava tratando o sintoma (peso). Agora você vai fazer diferente."
  },
  {
    question: "Tenho 40+ anos. Meu metabolismo já era. Vai funcionar?",
    answer: "Sim. Não importa sua idade. O Protocolo Restart funciona porque trata a inflamação, não porque depende de idade."
  },
  {
    question: "Quanto tempo leva para ver resultados?",
    answer: "Você começa a sentir a diferença em 2-3 dias. Do dia 4 ao 6 seu metabolismo acelera. Do dia 7 ao 9 você vê a transformação no espelho."
  },
  {
    question: "O que acontece depois dos 9 dias?",
    answer: "Você continua aplicando os princípios que aprendeu. Você pode usar o protocolo sempre que quiser desinflamar, desinchar e voltar a emagrecer de verdade."
  },
  {
    question: "Tenho rotina corrida, filhos, trabalho. Vou conseguir aplicar?",
    answer: "Sim. O Protocolo Restart foi feito especificamente para mulheres com vidas reais. Não precisa de tempo livre. Não precisa de dedicação extrema."
  },
  {
    question: "Qual é a diferença do Restart para outras dietas?",
    answer: "Outras dietas tratam o sintoma (peso). O Restart trata a causa (inflamação). Por isso funciona de verdade e sem efeito rebote."
  },
  {
    question: "Posso fazer o Protocolo Restart mais de uma vez?",
    answer: "Sim. Você pode usar o protocolo sempre que quiser. Muitas alunas fazem a cada 3-6 meses para manter os resultados."
  },
  {
    question: "E se eu quebrar o protocolo?",
    answer: "Não é o fim do mundo. Você volta ao protocolo no próximo dia. Mas dentro do programa eu te ensino como lidar com tentações e como manter o foco."
  }
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="bg-background py-12 px-4 md:py-16 esconder">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-10 text-balance">
          Ainda tem dúvidas? Talvez elas estejam respondidas aqui!
        </h2>

        <div className="space-y-3 mb-10">
          {faqs.map((faq, index) => (
            <FaqItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>

        <CTAButton text="QUERO MEU ACESSO AGORA!" />
      </div>
    </section>
  )
}

function FaqItem({
  question,
  answer,
  isOpen,
  onClick
}: {
  question: string
  answer: string
  isOpen: boolean
  onClick: () => void
}) {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/50 transition-colors"
      >
        <span className="text-foreground font-medium text-base pr-4">{question}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-primary flex-shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
        )}
      </button>
      {isOpen && (
        <div className="px-4 pb-4">
          <p className="text-muted-foreground text-base leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  )
}
