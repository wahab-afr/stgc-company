"use client"

import { SectionLink } from "@/components/section-link"
import { useContent } from "@/components/content-provider"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Phone } from "lucide-react"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { telHref } from "@/lib/types"

const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#why-us", label: "Why STGC" },
  { href: "/#process", label: "Process" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
]

export function Navbar() {
  const { settings } = useContent()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
    <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-hidden
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 xl:hidden"
        />
      )}
    </AnimatePresence>
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/" aria-label="STGC home" className="shrink-0">
            <Logo className="h-12 sm:h-14" />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-7">
            {navLinks.map((link) => (
              <SectionLink
                key={link.href}
                href={link.href}
                className="py-2 text-sm font-medium text-foreground/80 hover:text-brand transition-colors"
              >
                {link.label}
              </SectionLink>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden xl:flex items-center gap-5">
            <a
              href={telHref(settings.phone)}
              className="flex items-center gap-2 py-2 text-sm text-muted-foreground hover:text-brand transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{settings.phone}</span>
            </a>
            <Button asChild size="lg" className="rounded-full font-semibold">
              <SectionLink href="/#contact">Get a Quote</SectionLink>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="-mr-2 xl:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            // do not animate the height: framer-motion then resets the scroll position, and the links no longer reach their section
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto bg-background border-b border-border shadow-xl"
          >
            <div className="container mx-auto px-4 py-4">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <SectionLink
                    key={link.href}
                    href={link.href}
                    className="text-sm font-medium text-foreground/80 hover:text-brand transition-colors py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </SectionLink>
                ))}
                <div className="pt-4 border-t border-border">
                  <a
                    href={telHref(settings.phone)}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-brand transition-colors mb-2 py-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{settings.phone}</span>
                  </a>
                  <Button asChild className="w-full">
                    <SectionLink href="/#contact" onClick={() => setIsMobileMenuOpen(false)}>Get a Quote</SectionLink>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
    </>
  )
}
