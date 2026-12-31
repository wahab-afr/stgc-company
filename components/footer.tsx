"use client"

import { SectionLink } from "@/components/section-link"
import { useContent } from "@/components/content-provider"
import { motion } from "framer-motion"
import { telHref } from "@/lib/types"
import { Logo } from "@/components/logo"
import { Skyline } from "@/components/skyline"
import Link from "next/link"
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

const footerLinks = {
  company: [
    { label: "About Us", href: "/#why-us" },
    { label: "Our Process", href: "/#process" },
    { label: "Projects", href: "/#projects" },
    { label: "Contact", href: "/#contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
}

export function Footer() {
  const { settings, services, page } = useContent()
  const serviceLinks = services.map((s) => ({ label: s.title, href: `/services/${s.slug}` }))
  const socialLinks = [
    { icon: Facebook, href: settings.facebook, label: "Facebook" },
    { icon: Twitter, href: settings.twitter, label: "Twitter" },
    { icon: Linkedin, href: settings.linkedin, label: "LinkedIn" },
    { icon: Instagram, href: settings.instagram, label: "Instagram" },
  ].filter((s) => s.href)
  return (
    <footer className="dark relative overflow-hidden bg-background text-foreground">
      <div className="container relative z-10 mx-auto px-4 pt-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <a href="/" aria-label="STGC home" className="mb-6 inline-block"><Logo light className="h-16" /></a>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">{page.footerText}</p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Services Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="mb-5 font-serif text-lg font-semibold">
              Our services
            </h4>
            <ul className="space-y-1">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block py-1.5 text-muted-foreground hover:text-brand transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="mb-5 font-serif text-lg font-semibold">
              Company
            </h4>
            <ul className="space-y-1">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <SectionLink
                    href={link.href}
                    className="inline-block py-1.5 text-muted-foreground hover:text-brand transition-colors text-sm"
                  >
                    {link.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="mb-5 font-serif text-lg font-semibold">
              Contact us
            </h4>
            <div className="space-y-4 text-sm">
              <p className="text-muted-foreground">
                <span className="block text-foreground font-medium">Address:</span>
                {settings.address}
              </p>
              <div className="text-muted-foreground">
                <span className="block text-foreground font-medium">Phone:</span>
                {[settings.phone, settings.phone2].filter(Boolean).map((phone) => (
                  <a key={phone} href={telHref(phone)} className="block py-1.5 hover:text-brand transition-colors">
                    {phone}
                  </a>
                ))}
              </div>
              <p className="text-muted-foreground">
                <span className="block text-foreground font-medium">Email:</span>
                <a href={`mailto:${settings.email}`} className="block break-words py-1.5 hover:text-brand transition-colors">
                  {settings.email}
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
      <Skyline className="mx-auto -mb-0.5 mt-4 block w-full max-w-6xl px-4 text-primary" />
      {/* the skyline stands on this line; the copyright text is the last thing on the page */}
      <div className="relative z-10 border-t-2 border-primary">
        <div className="container mx-auto px-4 pb-24 pt-7 sm:pb-7">
          {/* Bottom Bar */}
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row md:pr-20 min-[1440px]:pr-0">
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} STGC. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-x-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="inline-block py-1.5 text-muted-foreground hover:text-brand transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
