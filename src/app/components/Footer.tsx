"use client";

import React from "react";
import {
  Globe,
  Heart,
  Code,
  Mail,
  Github,
  Linkedin,
  MessageCircle,
} from "lucide-react";
import { useAppSelector } from "../../store/hooks";
import {
  selectCurrentLocale,
  selectIsRTL,
  selectTranslations,
} from "../../store/localeSlice";

export default function Footer() {
  // Redux selectors
  const locale = useAppSelector(selectCurrentLocale);
  const isRTL = useAppSelector(selectIsRTL);
  const t = useAppSelector(selectTranslations);
  const currentYear = new Date().getFullYear();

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

  return (
    <>
      {/* Simple CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes gradient-shift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .hover-scale {
          transition: transform 0.3s ease;
        }

        .hover-scale:hover {
          transform: scale(1.1);
        }

        .gradient-text {
          background: linear-gradient(
            135deg,
            #667eea 0%,
            #764ba2 50%,
            #f093fb 100%
          );
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .developer-card {
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.15) 0%,
            rgba(255, 255, 255, 0.05) 100%
          );
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }
      `}</style>

      <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div
                className={`flex items-center space-x-3 mb-6 ${
                  isRTL ? "flex-row-reverse space-x-reverse" : ""
                }`}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center animate-float">
                  <Globe className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold gradient-text">
                    {tr("header.siteName")}
                  </h3>
                  <p className="text-purple-300 text-sm">
                    {tr("header.tagline")}
                  </p>
                </div>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
                {tr("footer.description")}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-purple-300">
                {tr("footer.sections.quickLinks.title")}
              </h4>
              <ul className="space-y-3">
                {Object.entries(t.footer.sections.quickLinks.items).map(
                  ([key, label]) => (
                    <li key={key}>
                      <a
                        href="#"
                        className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block"
                      >
                        {label}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-purple-300">
                {tr("footer.sections.legal.title")}
              </h4>
              <ul className="space-y-3">
                {Object.entries(t.footer.sections.legal.items).map(
                  ([key, label]) => (
                    <li key={key}>
                      <a
                        href="#"
                        className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block"
                      >
                        {label}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Developer Section - REBUILT FROM SCRATCH */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 opacity-80"></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              {/* Developer Info - CENTERED FOR BOTH LANGUAGES */}
              <div className="flex-1">
                <div className="developer-card p-5 rounded-xl transform hover:scale-105 transition-all duration-300">
                  {/* Container - Always Centered */}
                  <div className="text-center">
                    {/* Row 1: Badge - Centered */}
                    <div className="flex items-center justify-center mb-3">
                      <div className="flex items-center bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 px-3 py-2 rounded-lg space-x-2">
                        <Code className="w-4 h-4 text-white" />
                        <span className="text-white font-medium text-sm">
                          {tr("footer.developer.label")}
                        </span>
                      </div>
                    </div>

                    {/* Row 2: Name - Centered */}
                    <h3 className="text-lg font-bold bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent mb-2">
                      {tr("footer.developer.name")}
                    </h3>

                    {/* Row 3: Title - Centered */}
                    <p className="text-purple-200 text-sm font-medium mb-4">
                      {tr("footer.developer.title")}
                    </p>

                    {/* Row 4: Social Icons - Centered */}
                    <div className="flex items-center justify-center gap-3">
                      {[
                        {
                          icon: Github,
                          href: "#",
                          label: "GitHub",
                          color: "hover:bg-gray-700",
                        },
                        {
                          icon: Linkedin,
                          href: "#",
                          label: "LinkedIn",
                          color: "hover:bg-blue-600",
                        },
                        {
                          icon: MessageCircle,
                          href: "#",
                          label: "WhatsApp",
                          color: "hover:bg-green-600",
                        },
                        {
                          icon: Mail,
                          href: "#",
                          label: "Email",
                          color: "hover:bg-red-500",
                        },
                      ].map(({ icon: Icon, href, label, color }) => (
                        <a
                          key={label}
                          href={href}
                          className={`p-2 bg-white bg-opacity-10 ${color} rounded-lg transition-all duration-300 hover-scale group border border-white border-opacity-20 hover:border-opacity-40`}
                          aria-label={label}
                        >
                          <Icon className="w-4 h-4 text-gray-300 group-hover:text-white transition-colors" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Copyright */}
              <div className="flex items-center text-gray-300">
                <div
                  className={`flex items-center bg-white bg-opacity-5 px-4 py-2 rounded-full ${
                    isRTL
                      ? "flex-row-reverse space-x-reverse space-x-2"
                      : "space-x-2"
                  }`}
                >
                  <span className="text-sm">© {currentYear}</span>
                  <Heart className="w-4 h-4 text-red-400 animate-pulse" />
                  <span className="text-sm font-medium">
                    {tr("footer.copyright")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
