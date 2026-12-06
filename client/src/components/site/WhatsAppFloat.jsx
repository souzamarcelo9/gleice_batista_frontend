import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { WhatsAppIcon } from "./Icons"
import { whatsappLink } from "@/lib/content"

export default function WhatsAppFloat() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar no WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="fixed right-5 bottom-5 z-30 grid size-14 place-items-center rounded-full bg-[#1f8f4e] text-white shadow-lg shadow-black/25 transition-colors hover:bg-[#187a42] md:right-8 md:bottom-8"
        >
          <WhatsAppIcon className="size-7" />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
