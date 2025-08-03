"use client";

import React from "react";
import { Globe, Menu, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  toggleLocale,
  setLoading,
  selectCurrentLocale,
  selectIsLoading,
  selectIsRTL,
  selectTranslations,
} from "../../store/localeSlice";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  // Redux selectors
  const dispatch = useAppDispatch();
  const locale = useAppSelector(selectCurrentLocale);
  const isLoading = useAppSelector(selectIsLoading);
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

  // Handle locale toggle
  const handleToggleLocale = async () => {
    dispatch(setLoading(true));
    setTimeout(() => {
      dispatch(toggleLocale());
      dispatch(setLoading(false));
    }, 200);
  };

  return (
    <>
      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes pulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .animate-fadeInDown {
          animation: fadeInDown 0.8s ease-out;
        }

        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out;
        }

        .animate-pulse-gentle {
          animation: pulse 3s ease-in-out infinite;
        }

        .bg-gradient-animated {
          background: linear-gradient(
            -45deg,
            #667eea,
            #764ba2,
            #f093fb,
            #f5576c,
            #4facfe,
            #00f2fe
          );
          background-size: 400% 400%;
          animation: gradient 8s ease infinite;
        }

        .hover-lift {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hover-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }

        .glass-effect {
          backdrop-filter: blur(25px);
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.25);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .nav-link {
          position: relative;
          overflow: hidden;
        }

        .nav-link::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.2),
            transparent
          );
          transition: left 0.5s;
        }

        .nav-link:hover::before {
          left: 100%;
        }
      `}</style>

      {/* Main Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-effect animate-fadeInDown">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo Section */}
            <div
              className={`flex items-center ${
                isRTL ? "space-x-reverse" : ""
              } space-x-3 hover-lift`}
            >
              <div className="relative">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-animated rounded-xl flex items-center justify-center animate-pulse-gentle">
                  <Globe className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-ping"></div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                  {tr("header.siteName")}
                </h1>
                <p className="text-xs lg:text-sm text-gray-600">
                  {tr("header.tagline")}
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-2">
              {Object.entries(t.header.nav).map(([key, label], index) => (
                <a
                  key={key}
                  href="#"
                  className="nav-link relative px-6 py-3 mx-1 text-gray-800 hover:text-purple-700 font-semibold transition-all duration-300 hover-lift group bg-white bg-opacity-0 hover:bg-opacity-20 rounded-xl border border-transparent hover:border-purple-200"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {label}
                  <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-300 group-hover:w-3/4 rounded-full"></span>
                </a>
              ))}
            </nav>

            {/* Action Buttons */}
            <div
              className={`flex items-center ${
                isRTL ? "space-x-reverse" : ""
              } space-x-4 animate-slideInRight`}
            >
              {/* Language Toggle */}
              <button
                onClick={handleToggleLocale}
                disabled={isLoading}
                className="group relative px-6 py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-bold rounded-2xl hover-lift shadow-xl text-sm lg:text-base disabled:opacity-50 transition-all duration-300 hover:shadow-2xl overflow-hidden"
              >
                <span className="relative z-10">
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  ) : (
                    tr("header.buttons.languageSwitch")
                  )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-3 text-gray-700 hover:text-white transition-all duration-300 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-xl hover:shadow-lg"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={tr("header.buttons.menu")}
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden glass-effect border-t border-gray-200">
            <div
              className={`px-4 py-3 space-y-3 ${
                isRTL ? "text-right" : "text-left"
              }`}
            >
              {Object.entries(t.header.nav).map(([key, label]) => (
                <a
                  key={key}
                  href="#"
                  className="block px-4 py-3 text-gray-800 hover:text-purple-700 hover:bg-white hover:bg-opacity-50 rounded-lg transition-all duration-300 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Spacer to prevent content overlap */}
      <div className="h-16 lg:h-20"></div>
    </>
  );
}
