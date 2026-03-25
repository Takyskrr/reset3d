"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

const CHECKOUT_URL = "https://pay.segurofacil.online/wKM9RHYY"

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const [contentShown, setContentShown] = useState(false)

  useEffect(() => {
    // Listen for when content is shown by vturb
    const checkContentShown = () => {
      const esconderElements = document.querySelectorAll('.esconder')
      if (esconderElements.length > 0) {
        const firstElement = esconderElements[0]
        const style = window.getComputedStyle(firstElement)
        if (style.display !== 'none') {
          setContentShown(true)
        }
      }
    }

    // Check periodically
    const interval = setInterval(checkContentShown, 1000)
    
    const handleScroll = () => {
      // Show sticky CTA after scrolling 500px AND content is shown
      setIsVisible(window.scrollY > 500 && contentShown)
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      clearInterval(interval)
    }
  }, [contentShown])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-t border-border p-3 md:p-4 md:hidden esconder">
      <Link
        href={CHECKOUT_URL}
        className="
          block w-full
          bg-[#FB5D48] hover:bg-[#e54d3a]
          text-white text-center
          font-bold text-base
          py-3 px-6
          rounded-lg
          transition-all duration-300
          shadow-lg shadow-[#FB5D48]/30
        "
      >
        QUERO MEU ACESSO AGORA!
      </Link>
    </div>
  )
}
