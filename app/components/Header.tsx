
"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/", label: "Inicio" },
  { href: "/quienes-somos", label: "Quiénes somos" },
  { href: "/cartelera", label: "Cartelera", tag: "NUEVO" },
  { href: "/cines-con-historia", label: "Cines con historia", external: true },
  { href: "/servicios", label: "Servicios" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FEF9EE]/95 shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-md">
      {/* Franja superior */}
      <div className="bg-[#2A2420] text-[#F5F0E5]">
        <div className="mx-auto flex h-7 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F6BD67] sm:text-[11px]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F6BD67]" />
            <span>Nueva cartelera disponible cada semana</span>
          </div>
        </div>
      </div>

      {/* Barra principal */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex min-h-20 items-center justify-between gap-4">
          {/* Identidad */}
          <Link
            href="/"
            onClick={closeMenu}
            aria-label="Cine 4:3, inicio"
            className="group flex min-w-0 items-center gap-3"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#EDE8DD] transition-colors">
              <img
                src="/images/logo.svg"
                alt="Logo de Cine 4:3"
                className="h-full w-full scale-110 object-contain"
              />
            </span>

            <span className="flex min-w-0 flex-col">
              <span className="font-serif text-base font-bold leading-tight tracking-tight text-[#500606] sm:text-xl">
                Cine 4:3
              </span>
              <span className="mt-1 font-sans text-[9px] font-semibold uppercase tracking-[0.16em] text-[#805603] sm:text-[10px]">
                Ama tu barrio, recuerda tu cine
              </span>
            </span>
          </Link>

          {/* Navegación de escritorio */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {navigation.map((item) => (
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 border-b py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    pathname === item.href
                      ? "border-[#500606] text-[#500606]"
                      : "border-transparent text-[#564240] hover:border-[#500606] hover:text-[#500606]"
                  }`}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 border-b py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    pathname === item.href
                      ? "border-[#500606] text-[#500606]"
                      : "border-transparent text-[#564240] hover:border-[#500606] hover:text-[#500606]"
                  }`}
                >
                  {item.label}

                  {item.tag && (
                    <span className="rounded bg-[#500606] px-1.5 py-0.5 text-[9px] font-bold tracking-normal text-white">
                      {item.tag}
                    </span>
                  )}
                </Link>
              )
            ))}
          </nav>

          {/* Contacto y menú móvil */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/quienes-somos#contacto"
              className="hidden items-center gap-2 rounded-full bg-[#6E1D19] px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FEF9EE] transition-colors hover:bg-[#2A2420] sm:inline-flex"
            >
              Contacto
              <ArrowRight size={14} />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              className="inline-flex items-center justify-center rounded-lg border border-[#DCC0BD] p-2 text-[#500606] transition-colors hover:bg-[#EDE8DD] lg:hidden"
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </div>

      {/* Navegación móvil */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegación móvil"
          className="border-t border-[#DCC0BD] bg-[#FEF9EE] px-4 py-4 shadow-lg lg:hidden"
        >
          <div className="mx-auto grid max-w-[1440px] gap-2 sm:grid-cols-2">
            {navigation.map((item, index) => (
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`flex items-center justify-between rounded-md px-3 py-3 font-sans text-xs font-semibold uppercase tracking-wider transition-colors ${
                    pathname === item.href
                      ? "bg-[#EDE8DD] text-[#500606]"
                      : "text-[#564240] hover:bg-[#EDE8DD] hover:text-[#500606]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-[#805603]">
                      0{index + 1}
                    </span>
                    {item.label}
                  </span>
                  <ArrowRight size={15} />
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`flex items-center justify-between rounded-md px-3 py-3 font-sans text-xs font-semibold uppercase tracking-wider transition-colors ${
                    pathname === item.href
                      ? "bg-[#EDE8DD] text-[#500606]"
                      : "text-[#564240] hover:bg-[#EDE8DD] hover:text-[#500606]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-[#805603]">
                      0{index + 1}
                    </span>
                    {item.label}
                    {item.tag && (
                      <span className="rounded bg-[#500606] px-1.5 py-0.5 text-[9px] font-bold tracking-normal text-white">
                        {item.tag}
                      </span>
                    )}
                  </span>
                  <ArrowRight size={15} />
                </Link>
              )
            ))}

            <Link
              href="/quienes-somos#contacto"
              onClick={closeMenu}
              className="flex items-center justify-between rounded-md bg-[#6E1D19] px-3 py-3 font-sans text-xs font-semibold uppercase tracking-wider text-[#FEF9EE] transition-colors hover:bg-[#2A2420] sm:col-span-2"
            >
              Contacto
              <ArrowRight size={15} />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
