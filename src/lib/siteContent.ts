export const siteContent = {
  metadata: {
    title: "Your Site Title Here",
    description: "Your site description goes here. Replace this with human-written copy for the full site.",
  },

  navbar: {
    brand: {
      main: "Link",
      accent: "Pulse",
    },
    links: {
      dashboard: "Dashboard",
      login: "Log In",
      signup: "Get Started",
    },
  },

  hero: {
    label: "Your tagline goes here",
    headline: "Your headline goes here.",
    headlineAccent: "Your accent text here.",
    description: "Replace this line with your human-written description of what the product does.",
    primaryButton: "Get Started",
    secondaryButton: "See Features",
    features: [
      {
        title: "Feature One",
        desc: "Describe the first feature in your own words.",
      },
      {
        title: "Feature Two",
        desc: "Describe the second feature in your own words.",
      },
      {
        title: "Feature Three",
        desc: "Describe the third feature in your own words.",
      },
      {
        title: "Feature Four",
        desc: "Describe the fourth feature in your own words.",
      },
    ],
  },

  home: {
    pricingTitle: "Pricing",
    pricingSubtitle: "Choose a plan that fits your needs.",
    plans: [
      {
        title: "Free",
        price: "$0",
        features: ["Up to 5 links", "Basic analytics", "QR codes", "Standard support"],
        buttonText: "Select Plan",
      },
      {
        title: "Pro",
        price: "$9.99",
        highlight: true,
        features: ["Unlimited links", "Full analytics", "Custom aliases", "Your own domain", "Priority support"],
        buttonText: "Select Plan",
      },
      {
        title: "Team",
        price: "Custom",
        features: ["SSO & security", "SLA guarantee", "Team collaboration", "Dedicated API", "24/7 support"],
        buttonText: "Contact Sales",
      },
    ],
    ctaTitle: "Your final call-to-action headline here.",
    ctaText: "This is where you can explain the main benefit in simple and human language.",
    ctaButton: "Get Started",
  },

  pricing: {
    label: "Pricing Built for You",
    headline: "Simple pricing, unlimited possibility.",
    description: "Start for free and upgrade when you are ready. Replace this with your human copy.",
    plans: [
      {
        name: "Free",
        price: "$0",
        description: "Perfect for personal use and small projects.",
        features: ["Up to 5 short links", "Basic analytics", "Standard support", "Link Pulse branding"],
        buttonText: "Current Plan",
      },
      {
        name: "Pro",
        price: "$9.99",
        period: "/month",
        description: "For creators and professionals who need more.",
        features: ["Unlimited short links", "Advanced analytics", "Custom aliases", "Priority support", "Custom domains", "No branding"],
        buttonText: "Go Premium",
        highlight: true,
      },
    ],
    whyTitle: "Why Go Premium?",
    whySubtitle: "Replace this sentence with the main benefit of upgrading.",
    features: [
      { title: "Instant Shortening", desc: "Shorten links instantly with fast infrastructure." },
      { title: "Deep Analytics", desc: "Understand who is clicking and why." },
      { title: "Secure Links", desc: "Protect every link with reliable security." },
      { title: "Global Reach", desc: "Deliver fast redirects from anywhere in the world." },
      { title: "API Access", desc: "Integrate easily with your workflow." },
      { title: "Custom Branding", desc: "Use your own domain and remove all branding." },
    ],
  },

  footer: {
    description: "Replace this description with a short human-written summary of your business.",
    sections: [
      {
        title: "Product",
        links: [
          { name: "Features", href: "#" },
          { name: "Pricing", href: "#pricing" },
          { name: "Analytics", href: "#" },
          { name: "Custom Domains", href: "#" },
        ],
      },
      {
        title: "Resources",
        links: [
          { name: "Documentation", href: "#" },
          { name: "API Reference", href: "#" },
          { name: "Support", href: "#" },
          { name: "Blog", href: "#" },
        ],
      },
      {
        title: "Company",
        links: [
          { name: "About", href: "#" },
          { name: "Careers", href: "#" },
          { name: "Privacy", href: "#" },
          { name: "Terms", href: "#" },
        ],
      },
    ],
    legalYear: "2026",
    legalName: "LinkPulse",
    location: "Dhaka, Bangladesh",
    statusLabel: "System Status",
    privacyLabel: "Privacy",
    termsLabel: "Terms",
  },

  auth: {
    signup: {
      title: "Create your account.",
      subtitle: "Use your email to get started.",
      nameLabel: "Full Name",
      emailLabel: "Email Address",
      passwordLabel: "Password",
      submitButton: "Create Account",
      alternateMessage: "Already a member?",
      alternateAction: "Log in now",
      namePlaceholder: "John Doe",
      emailPlaceholder: "name@example.com",
      passwordPlaceholder: "Pick something strong",
    },
    login: {
      title: "Welcome Back.",
      subtitle: "Log in to manage your account.",
      emailLabel: "Email Address",
      passwordLabel: "Password",
      submitButton: "Sign in",
      alternateMessage: "New to LinkPulse?",
      alternateAction: "Create an account",
      emailPlaceholder: "name@example.com",
      passwordPlaceholder: "••••••••",
      forgotLabel: "Forgot?",
    },
  },

  dashboard: {
    analytics: {
      badge: "Real-time Insights",
      title: "Advanced Analytics",
      subtitle: "Replace this with a helpful summary of your analytics page.",
      comingTitle: "Analytics updates coming soon",
      comingText: "We are building new tracking features to help you understand click behavior.",
      ctaButton: "Join the Beta List",
      gridFeatures: [
        { label: "Live Tracking" },
        { label: "Instant Flux" },
        { label: "Heatmaps" },
        { label: "Audience" },
      ],
    },
    sidebar: {
      workspaceLabel: "Workspace",
      workspaceName: "Default Team",
      menuLabel: "Main Menu",
      links: [
        { label: "Overview", href: "/dashboard" },
        { label: "My Links", href: "/dashboard/links" },
        { label: "Analytics", href: "/dashboard/analytics" },
        { label: "Billing", href: "/pricing" },
        { label: "Settings", href: "/dashboard/settings" },
      ],
      proTitle: "Pulse Pro",
      proText: "Unlock advanced analytics and custom domains.",
      proAction: "Upgrade Now",
      activeLabel: "Network Active",
    },
  },
};
