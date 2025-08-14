'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { signOut, signIn } from 'next-auth/react';
import SpotifyIcon from '@/components/icons/SpotifyIcon';
import { useRouter } from 'next/navigation';
import LogoutIcon from './icons/LogoutIcon';

export default function Header({ session }) {
  const router = useRouter();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileRef = useRef(null);
  const [isVisible, setIsVisible] = useState(!!session?.user)

  useEffect(() => {
    if (!session?.user) {
      const handleScroll = () => {
        if (window.scrollY > 170) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    } else {
      setIsVisible(true);
    }
  }, [session]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSignOut = () => {
    signOut({ callbackUrl: "/" });
    setShowProfileMenu(false);
  };

  const handleLogoClick = () => {
    if (session?.user) {
      router.push('/home');
    } else {
      router.push('#aiplify');
    }
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 bg-black/20 backdrop-blur-sm border-b border-white/10 transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo de Aiplify */}
          <div className="cursor-pointer flex items-center" onClick={handleLogoClick}>
            <Image
              src="/aiplifycolor.svg"
              alt="Aiplify"
              width={120}
              height={32}
              className="h-8 w-auto"
            />
          </div>

          {/* Perfil del usuario o botón de inicio de sesión */}
          {session?.user ? (
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-3 bg-white/10 hover:bg-white/20 rounded-full px-4 py-2 transition-colors duration-200"
              >
                {/* Foto del usuario */}
                {session.user.image ? (
                  <Image
                    src={session.user.image}
                    alt={session.user.name || 'Usuario'}
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                ) : (
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {session.user.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                )}

                {/* Nombre del usuario */}
                <span className="text-white font-medium">
                  {session.user.name || 'Usuario'}
                </span>

                {/* Icono de flecha */}
                <svg
                  className={`w-4 h-4 text-white transition-transform duration-200 ${showProfileMenu ? 'rotate-180' : ''
                    }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Menú desplegable */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-black/90 backdrop-blur-sm border border-white/20 rounded-lg shadow-xl z-50">
                  <div className="py-1">
                    <button
                      onClick={handleSignOut}
                      className="w-full px-4 py-2 text-red-500 hover:bg-white/10 transition-colors duration-200 flex items-center justify-center space-x-2"
                    >
                      <LogoutIcon className="size-5" />
                      <span>Cerrar sesión</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => signIn('spotify')}
              className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full transition-colors duration-200"
            >
              <SpotifyIcon className="size-6" />
              <span>Conectar con Spotify</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}