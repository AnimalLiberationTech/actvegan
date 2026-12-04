/**
 * Brand Copy Configuration
 *
 * Centralizes all user-facing brand copy, taglines, legal text,
 * and page-specific content across the application.
 */

export const brandCopy = {
  // Global identity & metadata
  meta: {
    appName: "Act Vegan",
    shortName: "actFTA",
    navTitle: "act vegan",
    tagline: "Activist action & task coordination",
    organization: "Vegetarian Union of Moldova",
    domain: "act.vegan.md",
    copyright: (year = new Date().getFullYear()) =>
      `© ${year} Vegetarian Union of Moldova`,
  },

  // Navigation copy
  nav: {
    stats: "Stats",
    donate: "Donate",
    login: "Log in",
    getStarted: "Get started",
    dashboard: "Dashboard",
    logout: "Logout",
  },

  // Home / Landing page
  home: {
    hero: {
      titlePrefix: "to a ",
      titleHighlight1: "kinder",
      titleMiddle: " world\nin ",
      titleHighlight2: "small",
      titleSuffix: " steps",
      description:
        "We are a diverse collective of vegans teaming up to act towards the goals that matter to us.",
    },
    action: {
      slideLabelAuth: "Slide to open dashboard",
      slideLabelUnauth: "Slide to get started",
      slideDoneLabel: "Let's go",
      slideErrorLabel: "please log in",
    },
    art: {
      noteTop: "focus / 01",
      noteBottom: "one thing at a time",
      cardBadge: "Today",
      cardSubtext: "3 meaningful actions",
    },
  },

  // Stats / Impact page
  stats: {
    eyebrow: "Stats / the bigger picture",
    title: "Actions add up",
    titleHighlight: "when we can see them.",
    description:
      "actFTA is built around a simple idea: meaningful change starts with practical actions. This page makes the work behind that idea easier to understand.",
    whatWeMeasure: "What we measure",
    metrics: [
      { label: "Focus", value: "One useful action at a time" },
      { label: "Follow-through", value: "Plans that become completed work" },
      { label: "Learning", value: "Patterns that help us improve" },
    ],
    actionTypes: [
      {
        number: "01",
        title: "Choose a clear next step",
        text: "Turn a broad intention into one concrete action you can start today.",
      },
      {
        number: "02",
        title: "Make progress visible",
        text: "Track what moved forward so small contributions do not disappear.",
      },
      {
        number: "03",
        title: "Keep momentum kind",
        text: "Use priorities and context to focus your energy without adding pressure.",
      },
    ],
    footer:
      "Public impact reporting will grow as more actions are completed and verified. We prefer honest, useful numbers over vanity metrics.",
    cta: "Help make more action possible",
  },

  // Donate / Support page
  donate: {
    eyebrow: "Donate / support the work",
    title: "Help make",
    titleHighlight: "good action easier.",
    description:
      "actFTA is a small, purpose-driven project. Your support helps us keep the product calm, useful, and accessible to the people doing the work.",
    seeWaysButton: "See ways to help",
    seeApproachButton: "See our approach",
    asideQuote: "Small, steady support gives good ideas room to grow.",
    asideSubtext:
      "We will publish transparent updates about how contributions are used as the project develops.",
    sectionTitle: "Choose what fits",
    waysToHelp: [
      {
        title: "Give your time",
        text: "Help turn ideas into clear, useful actions by sharing your skills or feedback.",
        action: "Volunteer",
      },
      {
        title: "Share the work",
        text: "Invite someone who cares about practical progress to use actFTA with you.",
        action: "Tell a friend",
      },
      {
        title: "Fund the next step",
        text: "Support hosting, accessibility, and the thoughtful work needed to keep the project growing.",
        action: "Donate",
      },
    ],
  },

  // Authenticated Dashboard
  dashboard: {
    title: "Task Manager",
    subtitle: "Let's do more for the animals! Together.",
  },

  // Auth (Login, Register, Telegram)
  auth: {
    loginTitle: "Welcome back",
    loginSubtitle: "Log in to manage your tasks",
    registerTitle: "Create account",
    registerSubtitle: "Start making progress with less friction",
    telegramTitle: "act vegan",
    telegramConnecting: "Connecting to Telegram…",
    telegramSigningIn: "Signing you in with Telegram…",
    telegramSuccess: "✓ Signed in!",
    telegramFallback: "Redirecting to login…",
  },
};

export default brandCopy;
