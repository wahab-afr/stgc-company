"use client"

import { useContent } from "@/components/content-provider"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { waHref } from "@/lib/types"
import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  const { settings } = useContent()
  // the contact section has its own WhatsApp button, and this one would cover its fields on phones
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    const section = document.getElementById("contact")
    if (!section) return
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting))
    observer.observe(section)
    return () => observer.disconnect()
  }, [])
  return (
    <AnimatePresence>
    {!hidden && <motion.a
      href={waHref(settings.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0, transition: { duration: 0.15 } }}
      transition={{ type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-30 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white" />
      
      {/* Pulse Animation */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
    </motion.a>}
    </AnimatePresence>
  )
}
