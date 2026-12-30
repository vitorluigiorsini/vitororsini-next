"use client";

import { useEffect, useState } from "react";
import {
  languageText,
  navLinks,
  SOCIAL_LINKS,
  themeText,
} from "@/lib/constants";
import { useAppLanguageContext } from "@/contexts/LanguageContext";
import { useThemeContext } from "@/contexts/ThemeContext";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { LuMoon, LuSun } from "react-icons/lu";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(max-width: 640px)").matches;
    }
    return false;
  });

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    function handleChange(e: MediaQueryListEvent) {
      setIsMobile(e.matches);
    }
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  return isMobile;
}

export function Navbar() {
  const { toggleLanguage, languageOption, t } = useAppLanguageContext();
  const { toggleTheme } = useThemeContext();
  const isMobile = useIsMobile();
  const activeSection = useScrollSpy(["about", "experience", "projects", "contact"]);

  return (
    <nav className="w-full flex h-[3.5rem] items-center px-4 sm:px-6 fixed top-0 z-20 bg-primary/90 backdrop-blur">
      <div className="w-full flex sm:justify-between justify-center items-center max-w-7xl mx-auto">
        <div className="w-full flex items-center justify-between sm:justify-start sm:gap-8">
          <div className="xs:w-auto w-full flex justify-start items-center gap-8">
            <button
              onClick={() => window.scrollTo(0, 0)}
              className="flex items-center gap-2 cursor-pointer"
              aria-label="Home"
            >
              <img src="/images/logo.png" alt="logo" className="w-9 h-9 object-contain" />
            </button>
            <div className="flex items-center xs:gap-3 gap-2">
              <button
                onClick={() =>
                  window.open(SOCIAL_LINKS.github, "_blank", "noopener")
                }
                className="opacity-60 hover:opacity-100 xs:h-7 xs:w-7 h-6 w-6 rounded-full flex justify-center items-center cursor-pointer"
                aria-label="GitHub"
              >
                <img
                  src="/images/icon-github.png"
                  alt="github"
                  className="social-icon"
                />
              </button>
              <button
                onClick={() =>
                  window.open(SOCIAL_LINKS.linkedin, "_blank", "noopener")
                }
                className="opacity-60 hover:opacity-100 xs:h-7 xs:w-7 h-6 w-6 rounded-full flex justify-center items-center cursor-pointer"
                aria-label="LinkedIn"
              >
                <img
                  src="/images/icon-linkedin.png"
                  alt="linkedin"
                  className="social-icon"
                />
              </button>
              <button
                onClick={() =>
                  window.open(SOCIAL_LINKS.whatsapp, "_blank", "noopener")
                }
                className="opacity-60 hover:opacity-100 xs:h-7 xs:w-7 h-6 w-6 rounded-full flex justify-center items-center cursor-pointer"
                aria-label="WhatsApp"
              >
                <img
                  src="/images/icon-whatsapp.png"
                  alt="whatsapp"
                  className="social-icon"
                />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex h-7 min-w-7 items-center justify-center text-sm font-semibold tracking-wide text-text-secondary hover:text-secondary"
              aria-label={
                languageOption === "en"
                  ? t(languageText.switchToPortuguese)
                  : t(languageText.switchToEnglish)
              }
              title={
                languageOption === "en"
                  ? t(languageText.switchToPortuguese)
                  : t(languageText.switchToEnglish)
              }
            >
              {languageOption === "en" ? "EN" : "BR"}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-7 w-7 items-center justify-center text-xl text-text-secondary hover:text-secondary"
              aria-label={t(themeText.toggle)}
              title={t(themeText.toggle)}
            >
              <LuSun className="theme-icon-sun" aria-hidden="true" />
              <LuMoon className="theme-icon-moon" aria-hidden="true" />
            </button>
          </div>
        </div>
        {!isMobile && (
          <ul className="list-none flex flex-row gap-10">
            {navLinks.map((link) => (
              <li
                key={link.id}
                className={
                  activeSection === link.id
                    ? "text-text-primary hover:text-text-primary text-[18px] font-medium cursor-pointer transition-colors duration-200"
                    : "text-secondary hover:text-text-primary text-[18px] font-medium cursor-pointer transition-colors duration-200"
                }
              >
                <a href={`#${link.id}`}>{t(link.title)}</a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
}
