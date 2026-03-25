"use client"

import Script from "next/script"
import CTAButton from "./cta-button"

export default function HeroSection() {
  return (
    <section className="bg-background py-4 px-4 md:py-8">
      <div className="mx-auto max-w-md flex flex-col items-center">
        {/* Video Player - 9:16 aspect ratio, mobile optimized */}
        <div 
          className="relative w-full"
          style={{ 
            paddingBottom: '177.78%', /* 16:9 inverted = 9:16 */
            maxWidth: '400px',
          }}
        >
          <div 
            className="absolute inset-0"
            dangerouslySetInnerHTML={{
              __html: `<vturb-smartplayer id="vid-695e7401766bc0a605c4f8ae" style="display: block; margin: 0 auto; width: 100%; height: 100%;"></vturb-smartplayer>`
            }}
          />
        </div>
        
        {/* CTA Button - appears after video delay */}
        <div className="mt-4 w-full esconder">
          <CTAButton />
        </div>
      </div>
      
      {/* VTurb Player Script */}
      <Script
        src="https://scripts.converteai.net/a0a6e1c1-8d32-40e0-89b5-0ca35553590e/players/695e7401766bc0a605c4f8ae/v4/player.js"
        strategy="afterInteractive"
      />
      
      {/* Script to show hidden elements after video delay */}
      <Script id="vturb-delay-script" strategy="afterInteractive">
        {`
          var delaySeconds = 873;
          var player = document.querySelector("vturb-smartplayer");
          if (player) {
            player.addEventListener("player:ready", function() {
              player.displayHiddenElements(delaySeconds, [".esconder"], { persist: true });
            });
          }
        `}
      </Script>
    </section>
  )
}
