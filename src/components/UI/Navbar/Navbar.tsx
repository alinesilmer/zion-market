"use client";

import type React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingCart, Menu, Search, User } from "lucide-react";
import Button from "../../atoms/Button/Button";
import { useCart } from "@/src/utils/CartContext";
import logo from "../../../assets/images/logo.png";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Modal from "../../atoms/Modal/Modal";

export function Navbar() {
  const { getTotalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const term = searchTerm.trim();
    if (!term) return;

    router.push(`/products?search=${encodeURIComponent(term)}`);
    setIsSearchOpen(false);
  };

  return (
    <>
      <nav className="sticky top-0 z-40 border-b-2 border-gray-600 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex items-center justify-between px-15 py-6">
          {/* logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src={logo}
              alt="Logo Zion Market"
              className="h-10 w-auto"
              priority
            />
          </Link>

          {/* normal menu */}
          <div className="hidden items-center gap-6 md:flex">
            <Link
              href="/"
              className="text-sm font-medium text-foreground hover:text-secondary"
            >
              Inicio
            </Link>
            <Link
              href="/products"
              className="text-sm font-medium text-foreground hover:text-secondary"
            >
              Productos
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {/* search trigger */}
            <Button
              variant="ghost"
              size="sm"
              className="hidden md:flex"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Abrir buscador"
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* login btn */}
            <Link href="/administrador/login">
              <Button variant="ghost" size="sm">
                <User className="h-5 w-5" />
              </Button>
            </Link>

            {/* cart */}
            <Link href="/buy">
              <Button
                variant="primary"
                size="sm"
                className="relative bg-secondary text-secondary-foreground hover:bg-secondary/90"
              >
                <ShoppingCart className="h-5 w-5" />
                {getTotalItems() > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {getTotalItems()}
                  </span>
                )}
              </Button>
            </Link>

            {/* mobile menu */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* mobile menu */}
        {isMenuOpen && (
          <div className="border-t border-border bg-background px-4 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="text-sm font-medium text-foreground hover:text-secondary"
              >
                Inicio
              </Link>
              <Link
                href="/products"
                className="text-sm font-medium text-foreground hover:text-secondary"
              >
                Productos
              </Link>
              
            </div>
          </div>
        )}
      </nav>

      {/* search modal */}
      <Modal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        title="Buscar productos"
        size="lg"
      >
        <form
          onSubmit={handleSearchSubmit}
          className="flex flex-col gap-4"
        >
          <span className="text-sm font-medium text-gray-300">
            ¿Qué estás buscando?
          </span>

          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
                <Search className="h-4 w-4 text-muted-foreground" />
              </span>
              <input
                ref={searchInputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por nombre, categoría o marca..."
                className="w-full rounded-full border border-border bg-muted/40 px-9 py-2 text-sm text-foreground shadow-sm outline-none transition focus:border-secondary focus:bg-background focus:ring-2 focus:ring-secondary/40"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="sm"
              className="rounded-full px-4"
            >
              Buscar
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
