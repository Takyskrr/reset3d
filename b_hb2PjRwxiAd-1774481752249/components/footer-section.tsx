import Link from "next/link"

export default function FooterSection() {
  return (
    <footer className="bg-secondary py-8 px-4 esconder">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap justify-center items-center gap-3 text-sm mb-6">
          <Link 
            href="https://www.meurestart.com/politica-de-privacidade" 
            className="text-foreground hover:text-primary transition-colors"
          >
            Política de Privacidade
          </Link>
          <span className="text-muted-foreground">|</span>
          <Link 
            href="https://www.meurestart.com/termos-de-uso" 
            className="text-foreground hover:text-primary transition-colors"
          >
            Termos de Uso
          </Link>
          <span className="text-muted-foreground">|</span>
          <Link 
            href="https://wa.me/message/QECXDQBDNTEJC1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-foreground hover:text-primary transition-colors"
          >
            Suporte
          </Link>
          <span className="text-muted-foreground">|</span>
          <Link 
            href="http://linkedin.com/company/meurestart" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-foreground hover:text-primary transition-colors"
          >
            Trabalhe Conosco
          </Link>
        </div>

        <p className="text-muted-foreground text-xs leading-relaxed text-center mb-6">
          Os conteúdos do MEU RESTART® têm caráter exclusivamente educativo e informativo, 
          não substituem consulta com profissional habilitado e não se destinam a diagnosticar, 
          tratar, curar ou prevenir doenças. Os resultados podem variar de pessoa para pessoa. 
          Consulte seu médico antes de iniciar qualquer programa de exercícios, dieta ou suplementação.
        </p>

        <div className="border-t border-border pt-4">
          <p className="text-muted-foreground text-xs text-center">
            MEU RESTART® – CNPJ: 49.804.308/0001-89 – © 2025 Todos os direitos reservados
          </p>
        </div>
      </div>
    </footer>
  )
}
