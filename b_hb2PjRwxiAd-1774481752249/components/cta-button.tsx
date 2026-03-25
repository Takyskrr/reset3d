import Link from "next/link"

const CHECKOUT_URL = "https://pay.segurofacil.online/wKM9RHYY"

interface CTAButtonProps {
  text?: string
  className?: string
}

export default function CTAButton({ 
  text = "QUERO ACESSO IMEDIATO!", 
  className = "" 
}: CTAButtonProps) {
  return (
    <Link
      href={CHECKOUT_URL}
      className={`
        block w-full
        bg-[#FB5D48] hover:bg-[#e54d3a]
        text-white text-center
        font-bold text-base md:text-lg
        py-4 px-6
        rounded-lg
        transition-all duration-300
        hover:scale-105
        shadow-lg shadow-[#FB5D48]/30
        ${className}
      `}
    >
      {text}
    </Link>
  )
}
