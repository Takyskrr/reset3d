import Image from "next/image"

const testimonials = [
  {
    name: "Kelly",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7e73466a-g9bq9vVjnhEYsXGkeafjlUpsu4o9oB.webp"
  },
  {
    name: "Stefany",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2eb997f-vVdKGCK7quzfghxNeIr7zNYTHa6hdl.webp"
  },
  {
    name: "Danielle",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2a9a38c4-Gv1ycEx1tMpsiiKiIu1LK6zYdgQ3gb.webp"
  }
]

export default function TestimonialsSection() {
  return (
    <section className="bg-secondary py-12 px-4 md:py-16 esconder">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-4 text-balance">
          Veja o que mulheres comuns como você estão dizendo...
        </h2>
        
        <p className="text-muted-foreground text-center text-base md:text-lg mb-8">
          Essas não são celebridades. Não são influencers. São mulheres reais, com vidas reais, com os mesmos problemas que você.
        </p>
        <p className="text-foreground text-center text-lg md:text-xl font-semibold mb-10">
          E todas elas conseguiram resultados em apenas 9 dias.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="relative aspect-square">
                <Image
                  src={testimonial.image}
                  alt={`Transformação da ${testimonial.name}`}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-foreground font-semibold text-center py-3">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
