"use client";

import { Link, usePathname } from "@/i18n/routing"; 
import { useTranslations, useLocale } from "next-intl";
import { useState } from "react";
import { Menu, X, Code2, Globe } from "lucide-react"; 

export default function Navbar() {
  const t = useTranslations('HomePage');
  const locale = useLocale(); // Detectamos el idioma actual ('es' o 'en')
  const pathname = usePathname(); // Detectamos la ruta actual
  const [isOpen, setIsOpen] = useState(false);

  // Calculamos el idioma opuesto para el botón
  const nextLocale = locale === 'es' ? 'en' : 'es';

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" }, 
    { name: "Projects", href: "#projects" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-gray-900 dark:text-white">
            <Code2 className="text-blue-600 dark:text-blue-400" />
            <span>Edgar Lomas</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            
            {/* --- BOTÓN DE IDIOMA (Desktop) --- */}
            <Link 
                href={pathname} 
                locale={nextLocale} 
                className="flex items-center gap-2 px-3 py-2 rounded-full bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-all text-sm font-semibold"
            >
                <Globe size={18} />
                <span>{nextLocale.toUpperCase()}</span>
            </Link>
          </div>

          {/* Mobile Menu Button & Language (Mobile) */}
          <div className="md:hidden flex items-center gap-4">
            
            {/* --- BOTÓN DE IDIOMA (Mobile) --- */}
            <Link 
                href={pathname} 
                locale={nextLocale} 
                className="p-2 rounded-full bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-200"
            >
                <Globe size={20} />
            </Link>

            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-700 dark:text-gray-200">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-black border-b border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-900 hover:text-blue-600 dark:hover:text-blue-400"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}