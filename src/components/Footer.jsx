'use client';

import Instagram from "./icons/InstagramIcon";
import GitHub from "./icons/GithubIcon";

export default function ContactFooter() {
  return (
    <footer className="border-t bg-black/20 backdrop-blur-sm border-white/10 py-4 text-white/15">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Nombre */}
        <span className="text-sm font-semibold">Eduardo Poot 2025</span>
        
        {/* Redes sociales */}
        <div className="flex gap-4">
          <a href="https://www.instagram.com/eduard0_poot/" className="hover:text-gray-300 transition">
            <Instagram className="size-6"/>
          </a>
          <a href="https://github.com/Eduard0PC" className="hover:text-gray-300 transition">
            <GitHub className="size-6"/>
          </a>
        </div>

      </div>
    </footer>
  );
}
