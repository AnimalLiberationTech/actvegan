export const brandCopy = {
  meta: {
    appName: "GTD",
    shortName: "GTD",
    navTitle: "GTD",
    tagline: "A clear system for meaningful work",
    organization: "GTD",
    domain: "gtd.app",
    copyright: (year = new Date().getFullYear()) => `© ${year} GTD`,
  },
  nav: {
    stats: "Insights",
    donate: "About",
    login: "Sign in",
    getStarted: "Get started",
    dashboard: "Workspace",
    logout: "Sign out",
  },
  home: {
    hero: {
      titlePrefix: "Out of stress,\ninto the ",
      titleHighlight1: "flow",
      titleMiddle: "",
      titleHighlight2: "",
      titleSuffix: "",
      description:
        "A calm, practical workspace to organize priorities, move projects forward, and finish what matters.",
    },
    action: {
      slideLabelAuth: "Slide to open your workspace",
      slideLabelUnauth: "Slide to create your workspace",
      slideDoneLabel: "Let's begin",
      slideErrorLabel: "please sign in",
    },
    art: {
      noteTop: "YOUR WORK / IN FOCUS",
      noteBottom: "clear priorities, steady progress",
      cardBadge: "Today",
      cardSubtext: "3 priorities in focus",
    },
  },
  stats: {
    eyebrow: "Insights / your progress",
    title: "Turn plans into",
    titleHighlight: "measurable progress.",
    description:
      "GTD brings your next actions into view, helping you see what is moving forward and where your attention is best spent.",
    whatWeMeasure: "What you can track",
    metrics: [
      { label: "Focus", value: "Clear priorities for today" },
      { label: "Progress", value: "Work completed over time" },
      { label: "Momentum", value: "Projects moving forward" },
    ],
    actionTypes: [
      {
        number: "01",
        title: "Capture the next action",
        text: "Convert open loops into specific, manageable steps.",
      },
      {
        number: "02",
        title: "Make work visible",
        text: "See priorities, ownership, and progress in one place.",
      },
      {
        number: "03",
        title: "Review and refine",
        text: "Use a clear view of your work to plan what comes next.",
      },
    ],
    footer:
      "Progress reporting grows with your work. We prioritize clear, useful information over vanity metrics.",
    cta: "Bring your next project into focus",
  },
  donate: {
    eyebrow: "About / built for better work",
    title: "A better way to",
    titleHighlight: "get things done.",
    description:
      "GTD is a task workspace grounded in science and decades of management experience of the most successful leaders and CEOs, " +
      "designed to make planning simpler and follow-through more reliable.",
    seeWaysButton: "Explore the workspace",
    seeApproachButton: "See how it works",
    asideQuote: "Clarity creates the space to do your best work.",
    asideSubtext:
      "A thoughtful system keeps priorities visible without adding noise to your day.",
    sectionTitle: "A practical system",
    waysToHelp: [
      {
        title: "Capture what matters",
        text: "Get tasks and ideas out of your head and into a trusted workspace.",
        action: "Capture",
      },
      {
        title: "Choose your focus",
        text: "Make the next useful action clear for you and your team.",
        action: "Prioritize",
      },
      {
        title: "Close the loop",
        text: "Track progress and complete work with confidence.",
        action: "Complete",
      },
    ],
  },
  dashboard: {
    title: "Your Workspace",
    subtitle: "Clear priorities. Consistent progress.",
  },
  auth: {
    loginTitle: "Welcome back",
    loginSubtitle: "Sign in to pick up where you left off",
    registerTitle: "Create your workspace",
    registerSubtitle: "Organize your work and focus on what matters",
    telegramTitle: "GTD",
    telegramConnecting: "Connecting to GTD…",
    telegramSigningIn: "Signing you in…",
    telegramSuccess: "✓ Signed in!",
    telegramFallback: "Redirecting to sign in…",
  },
};

export default brandCopy;
