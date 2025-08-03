"use client";

import React, { useEffect, useState } from "react";
import {
  Globe,
  MapPin,
  Users,
  Sparkles,
  ArrowRight,
  Play,
  Star,
} from "lucide-react";
import { useAppSelector } from "../../store/hooks";
import {
  selectCurrentLocale,
  selectIsRTL,
  selectTranslations,
} from "../../store/localeSlice";

export default function HeroSection() {
  // Redux selectors
  const locale = useAppSelector(selectCurrentLocale);
  const isRTL = useAppSelector(selectIsRTL);
  const t = useAppSelector(selectTranslations);

  // Animation states
  const [isVisible, setIsVisible] = useState(false);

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

  // Animation effects
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Static stats data - no animation
  const statsData = [
    {
      key: "countries",
      icon: Globe,
      value: "195",
      label: isRTL ? "دولة حول العالم" : "Countries Worldwide",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      key: "capitals",
      icon: MapPin,
      value: "195",
      label: isRTL ? "عاصمة مختلفة" : "Different Capitals",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      key: "languages",
      icon: Star,
      value: "7K+",
      label: isRTL ? "لغة ولهجة" : "Languages & Dialects",
      gradient: "from-orange-500 to-red-500",
    },
    {
      key: "users",
      icon: Users,
      value: "50K+",
      label: isRTL ? "مستخدم نشط" : "Active Users",
      gradient: "from-green-500 to-emerald-500",
    },
  ];

  // Countries data for floating cards
  const countriesData = [
    {
      name: "Egypt",
      flag: "🇪🇬",
      capital: "Cairo",
      color: "from-red-400 to-red-600",
    },
    {
      name: "France",
      flag: "🇫🇷",
      capital: "Paris",
      color: "from-blue-400 to-blue-600",
    },
    {
      name: "Japan",
      flag: "🇯🇵",
      capital: "Tokyo",
      color: "from-pink-400 to-pink-600",
    },
    {
      name: "Brazil",
      flag: "🇧🇷",
      capital: "Brasília",
      color: "from-green-400 to-green-600",
    },
    {
      name: "UAE",
      flag: "🇦🇪",
      capital: "Abu Dhabi",
      color: "from-purple-400 to-purple-600",
    },
    {
      name: "Canada",
      flag: "🇨🇦",
      capital: "Ottawa",
      color: "from-orange-400 to-orange-600",
    },
  ];

  return (
    <>
      {/* Custom CSS for hero animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(2deg);
          }
        }

        @keyframes floatReverse {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(-2deg);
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

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out forwards;
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        .animate-float-reverse {
          animation: floatReverse 5s ease-in-out infinite;
        }

        .bg-gradient-animated {
          background: linear-gradient(
            135deg,
            #667eea,
            #764ba2,
            #f093fb,
            #f5576c,
            #4facfe
          );
          background-size: 300% 300%;
          animation: gradient 6s ease infinite;
        }

        .glass-effect {
          backdrop-filter: blur(25px);
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .hero-card {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hero-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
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

        .floating-card {
          transition: all 0.3s ease;
        }

        .floating-card:hover {
          transform: translateY(-5px) scale(1.05);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
        }

        .country-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          transform-style: preserve-3d;
        }
      `}</style>

      <section className="relative min-h-[70vh] bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 overflow-hidden">
        {/* Clean Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-16 w-64 h-64 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute bottom-32 right-32 w-72 h-72 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-full opacity-15 blur-3xl"></div>
        </div>

        {/* Main Content - WITH STATIC STATS */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center min-h-[65vh]">
            {/* Content Section */}
            <div
              className={`${
                isRTL ? "lg:order-2" : "lg:order-1"
              } text-center lg:text-left ${isRTL ? "lg:text-right" : ""}`}
            >
              {/* Premium Badge */}
              <div
                className={`inline-flex items-center px-4 py-2 bg-gradient-animated rounded-full text-white text-sm font-semibold mb-3 shadow-lg ${
                  isVisible ? "animate-fadeInUp" : "opacity-0"
                }`}
              >
                <Star className="w-4 h-4 mr-2" />
                <span>{tr("hero.subtitle")}</span>
                <Sparkles className="w-4 h-4 ml-2" />
              </div>

              {/* Main Title */}
              <h1
                className={`text-4xl lg:text-5xl xl:text-6xl font-black mb-3 leading-tight ${
                  isVisible ? "animate-fadeInUp" : "opacity-0"
                }`}
                style={{ animationDelay: "0.2s" }}
              >
                <span className="gradient-text">{tr("hero.title")}</span>
              </h1>

              {/* Description */}
              <p
                className={`text-lg lg:text-xl text-gray-700 mb-4 leading-relaxed max-w-xl font-medium ${
                  isVisible ? "animate-fadeInUp" : "opacity-0"
                }`}
                style={{ animationDelay: "0.4s" }}
              >
                {tr("hero.description")}
              </p>

              {/* Action Buttons */}
              <div
                className={`flex flex-col sm:flex-row gap-4 mb-6 ${
                  isRTL
                    ? "justify-center lg:justify-end"
                    : "justify-center lg:justify-start"
                } ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
                style={{ animationDelay: "0.6s" }}
              >
                <button className="group relative bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-red-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10">
                    {tr("hero.buttons.explore")}
                  </span>
                  <ArrowRight
                    className={`w-5 h-5 ${
                      isRTL ? "mr-2 rotate-180" : "ml-2"
                    } group-hover:translate-x-1 transition-transform relative z-10`}
                  />
                </button>

                <button className="group bg-white/80 backdrop-blur-lg text-purple-700 px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center border-2 border-purple-200 hover:bg-white">
                  <Play
                    className={`w-5 h-5 ${
                      isRTL ? "ml-2" : "mr-2"
                    } group-hover:scale-110 transition-transform`}
                  />
                  <span>{tr("hero.buttons.learn")}</span>
                </button>
              </div>
            </div>

            {/* Visual Section - Countries Grid */}
            <div
              className={`${isRTL ? "lg:order-1" : "lg:order-2"} relative ${
                isVisible ? "animate-slideInRight" : "opacity-0"
              }`}
              style={{ animationDelay: "0.8s" }}
            >
              <div className="relative">
                {/* Beautiful Countries Grid */}
                <div className="country-grid max-w-md mx-auto">
                  {countriesData.map((country, index) => (
                    <div
                      key={country.name}
                      className={`floating-card country-card glass-effect rounded-2xl p-4 text-center transform hover:scale-105 transition-all duration-300 ${
                        index % 2 === 0
                          ? "animate-float"
                          : "animate-float-reverse"
                      }`}
                      style={{
                        animationDelay: `${index * 0.2}s`,
                        zIndex: countriesData.length - index,
                      }}
                    >
                      <div className="text-3xl mb-2">{country.flag}</div>
                      <div className="text-sm font-bold text-gray-800 mb-1">
                        {country.name}
                      </div>
                      <div className="text-xs text-gray-600">
                        {country.capital}
                      </div>
                      <div
                        className={`mt-2 h-1 bg-gradient-to-r ${country.color} rounded-full`}
                      ></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section - STATIC NUMBERS */}
          <div
            className={`mt-4 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
            style={{ animationDelay: "1s" }}
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {statsData.map(
                ({ key, icon: Icon, value, label, gradient }, index) => (
                  <div key={key} className="text-center">
                    <div className="hero-card bg-white/60 backdrop-blur-lg rounded-2xl p-5 shadow-lg border border-white/30 h-full">
                      <div
                        className={`w-12 h-12 mx-auto mb-3 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center shadow-lg`}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-2xl lg:text-3xl font-black text-gray-800 mb-1">
                        {value}
                      </div>
                      <div className="text-xs text-gray-600 font-semibold leading-tight">
                        {label}
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* Bottom Decorative Wave */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
          <svg viewBox="0 0 1440 120" className="w-full h-auto">
            <path
              fill="url(#heroGradient)"
              fillOpacity="0.6"
              d="M0,32L48,37.3C96,43,192,53,288,64C384,75,480,85,576,80C672,75,768,53,864,48C960,43,1056,53,1152,64C1248,75,1344,85,1392,90.7L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            />
            <defs>
              <linearGradient
                id="heroGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#667eea" />
                <stop offset="33%" stopColor="#764ba2" />
                <stop offset="66%" stopColor="#f093fb" />
                <stop offset="100%" stopColor="#f5576c" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>
    </>
  );
}
