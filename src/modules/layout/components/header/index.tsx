"use client";

import { ReactNode, useEffect, useState } from "react";

export default function HeaderComponent({ children }: { children: ReactNode }) {
  const [isVisible, setIsVisible] = useState(true)
  const [isTop, setIsTop] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY

      // Yukarıda mı?
      setIsTop(currentScroll <= 0)

      // Aşağı doğru scroll
      if (currentScroll > lastScrollY) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }

      setLastScrollY(currentScroll)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <div
      className={`
        fixed top-0 left-0 w-full h-[63px] flex items-center justify-between px-6 transition-all duration-300 z-50
        ${isTop ? "bg-transparent text-white" : "bg-white text-black shadow-md"}
        ${isVisible ? "translate-y-0" : "-translate-y-full"}
      `}
    >
      {children}
    </div>
  )
}
