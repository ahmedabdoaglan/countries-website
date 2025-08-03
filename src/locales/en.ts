// English translations - All English content for the website
export const en = {
  // Common elements
  common: {
    loading: "Loading...",
    error: "Something went wrong",
    retry: "Try again",
    close: "Close",
    save: "Save",
    cancel: "Cancel",
    search: "Search",
    filter: "Filter",
    reset: "Reset",
    exploreNow: "Explore Now",
  },

  // Header navigation
  header: {
    siteName: "WorldCap Explorer",
    tagline: "Discover Countries & Capitals Around the World",
    nav: {
      home: "Home",
      countries: "Countries",
      capitals: "Capitals",
      explore: "Explore",
      about: "About",
      contact: "Contact",
    },
    buttons: {
      search: "Search Countries",
      languageSwitch: "العربية",
      menu: "Menu",
    },
  },

  // Homepage content
  home: {
    welcome: {
      greeting: "Hello Ahmed! 👋",
      title: "Welcome to World Explorer",
      subtitle: "Your Ultimate Guide to Countries, Capitals & Cultures",
      description:
        "Discover fascinating information about every country in the world, from capitals and currencies to tourist attractions and cultural insights.",
    },
    features: {
      countries: {
        title: "195 Countries",
        description:
          "Explore detailed information about all countries worldwide",
      },
      capitals: {
        title: "Capital Cities",
        description:
          "Learn about capital cities and their unique characteristics",
      },
      tourism: {
        title: "Tourist Destinations",
        description: "Discover the most beautiful places to visit",
      },
      currencies: {
        title: "Currencies & Economy",
        description: "Financial information and economic data",
      },
      languages: {
        title: "Languages & Culture",
        description: "Official languages and cultural heritage",
      },
      flags: {
        title: "National Flags",
        description: "Beautiful flag designs and their meanings",
      },
    },
  },

  // Footer content
  footer: {
    description:
      "WorldCap Explorer is your comprehensive guide to discovering countries, capitals, currencies, and tourist destinations around the world. Explore the beauty of our planet!",
    developer: {
      label: "Website Developer",
      name: "Ahmed Abdo",
      title: "Professional Frontend Developer",
      description:
        "Passionate about creating amazing web experiences and professional websites",
    },
    sections: {
      quickLinks: {
        title: "Quick Links",
        items: {
          home: "Home",
          countries: "Countries",
          search: "Search",
          about: "About Us",
        },
      },
      resources: {
        title: "Resources",
        items: {
          documentation: "Documentation",
          apiAccess: "API Access",
          downloads: "Downloads",
          support: "Support",
        },
      },
      legal: {
        title: "Legal",
        items: {
          privacy: "Privacy Policy",
          terms: "Terms of Service",
          cookies: "Cookie Policy",
          disclaimer: "Disclaimer",
        },
      },
      social: {
        title: "Follow Us",
      },
    },
    copyright: "All Rights Reserved",
    madeWith: "Made with",
    love: "love",
  },

  // Hero Section
  hero: {
    title: "Discover the World Around You",
    subtitle:
      "An exploratory journey around countries, capitals and different cultures",
    description:
      "Your first destination to explore all countries of the world and their capitals, and learn about the details of each country from currencies, languages, tourism and amazing cultural information.",
    buttons: {
      explore: "Start Exploring",
      learn: "Learn More",
    },
    stats: {
      countries: {
        number: "195",
        label: "Countries Worldwide",
      },
      capitals: {
        number: "195",
        label: "Different Capitals",
      },
      languages: {
        number: "7000+",
        label: "Languages & Dialects",
      },
      users: {
        number: "50K+",
        label: "Active Users",
      },
    },
  },
} as const;
