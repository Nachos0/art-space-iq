"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { getTranslation, type Language } from "@/lib/translations"

export default function Footer() {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    // Get stored language preference or default to English
    const storedLang = localStorage.getItem("language") as Language
    if (storedLang && (storedLang === "en" || storedLang === "ar")) {
      setLanguage(storedLang)
    }
  }, [])

  return (
    <footer className="bg-[#3d4f39] py-16 text-white">
      <div className="container">
        <div className={`grid gap-12 md:grid-cols-2 ${language === "ar" ? "text-right" : "text-left"}`}>
          <div>
            <div className={`flex items-center gap-3 justify-start`}>
              {language === "en" ? (
                <>
                  <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center">
                    <span className="text-[#3d4f39] font-medium">AS</span>
                  </div>
                  <span className="text-2xl font-bold">Art Space</span>
                </>
              ) : (
                <>
                  <div className="h-10 w-10 overflow-hidden rounded-full bg-white">
                    <Image src="/images/art-space-logo.jpg" alt="ارت سبيس" width={40} height={40} className="object-cover" />
                  </div>
                  <span className="text-2xl font-bold">ارت سبيس</span>
                </>
              )}
            </div>
            <p className="mt-6 text-white/80 leading-relaxed">
              {language === "en"
                ? "A unique space where art and coffee culture come together to create an inspiring environment for creativity, connection, and community."
                : "مساحة فريدة حيث تجتمع ثقافة الفن والقهوة لخلق بيئة ملهمة للإبداع والتواصل والمجتمع."}
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-xl mb-6">{language === "en" ? "Quick Links" : "روابط سريعة"}</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-white/80 hover:text-white transition-colors">
                  {getTranslation("home", language)}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-white/80 hover:text-white transition-colors">
                  {getTranslation("gallery", language)}
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-white/80 hover:text-white transition-colors">
                  {getTranslation("events", language)}
                </Link>
              </li>
              <li>
                <Link href="/cafe" className="text-white/80 hover:text-white transition-colors">
                  {getTranslation("cafe", language)}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/80 hover:text-white transition-colors">
                  {getTranslation("contact", language)}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/10 text-center text-white/60">
          <p>{getTranslation("copyright", language)}</p>
        </div>
      </div>
    </footer>
  )
}
