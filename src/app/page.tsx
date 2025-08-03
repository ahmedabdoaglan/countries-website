"use client";

import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import { useAppSelector } from "../store/hooks";
import {
  selectCurrentLocale,
  selectIsRTL,
  selectTranslations,
} from "../store/localeSlice";

export default function HomePage() {
  // Redux selectors
  const locale = useAppSelector(selectCurrentLocale);
  const isRTL = useAppSelector(selectIsRTL);
  const t = useAppSelector(selectTranslations);

  // Translation function
  const tr = (keyPath: string): string => {
    const keys = keyPath.split(".");
    let result: any = t;

    for (const key of keys) {
      if (result && typeof result === "object" && key in result) {
        result = result[key];
      } else {
        return keyPath;
      }
    }

    return typeof result === "string" ? result : keyPath;
  };

  // Update document direction and language
  React.useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.dir = isRTL ? "rtl" : "ltr";
      document.documentElement.lang = locale;
    }
  }, [isRTL, locale]);

  return (
    <div className={`min-h-screen overflow-x-hidden ${isRTL ? "rtl" : "ltr"}`}>
      {/* Header Component */}
      <Header />

      {/* Hero Section - New Compact Design */}
      <HeroSection />

      {/* Footer Component */}
      <Footer />
    </div>
  );
}
