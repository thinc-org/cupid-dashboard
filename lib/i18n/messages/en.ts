import type { Messages } from "../types";
export const en = {
  title: "CUpid Analytics & Insights",
  language: "Language",
  analytics: "Insights & Analytics",
  signOut: "Sign out",
  signingOut: "Signing out…",
  signingIn: "Signing in…",
  signIn: "Staff sign-in",
  authHint:
    "Sign in with an approved staff Google account to view CUpid user and daily deck insights.",
  notConfigured: "Google sign-in is not configured.",
  checking: "Checking your staff session…",
  googleFailed: "Google sign-in could not load. Please reload to try again.",
  rejected: "Google sign-in was rejected.",
  invalidSession: "The dashboard returned an invalid staff session.",
  authNetwork:
    "The dashboard could not reach its sign-in service. Please try again.",
  sessionError: "Could not check your session.",
  sessionNetwork:
    "The dashboard could not check your session. Please try again.",
  signOutError: "Could not sign out. Please try again.",
  http: "Could not load data.",
  invalid: "Unexpected response.",
  timeout: "Request timed out. Please try again.",
  network: "Service unreachable. Please try again.",
  audience: "Users & Matching",
  decks: "Daily Decks",
  sections: "Insight sections",
  supply: "Users vs. Preferences",
  demo: "Age, Values & Interests",
  audienceInsights: "User insights",
  deckInsights: "Daily deck insights",
  loading: "Loading insights…",
  empty:
    "Not enough data to show (need at least 5 users or decks). Try widening the date range or clearing a filter.",
  hidden: "Hidden for privacy",
  small: "Hidden (<5)",
  users: "Users",
  selections: "Picks",
  guide: "Guide",
  guideTitle: "How to read this dashboard",
  close: "Close guide",
  privacy: "Privacy (<5 rule)",
  privacyBody:
    "Any group with fewer than 5 people is hidden or grouped into Other to protect user privacy. A hidden bar never means zero. Totals may also be hidden when showing them would reveal a small group.",
  scope: "Dates & filters",
  scopeBody:
    "Pick up to 366 days in Bangkok time (GMT+7). On Users & Matching, dates filter when users signed up. On Daily Decks, dates filter when decks were sent, and profile filters apply to the person receiving the deck.",
  reading: "Reading percentages",
  readingBody:
    "Single-choice charts count each user once. Multi-select charts (such as values or match filters) divide percentages by total picks, since one person can pick several options. 'Open to anyone' is counted separately.",
  glossary: "Quick glossary",
  glossaryBody:
    "Completed profile (Onboarded) = finished setting up profile to start matching. Paused = taking a break from matching. Open to anyone = left a match filter unrestricted. Daily deck = the daily batch of match profiles sent to one user. Finished deck = user viewed every profile in that deck.",
  week: "Last 7 Days",
  fortnight: "Last 14 Days",
  month: "Last 30 Days",
  semester: "This Semester",
  filters: "Filters",
  active: "active",
  apply: "Apply filters",
  dirty: "Changes not applied",
  updating: "Updating…",
  sample: "Sample",
  sampleOn: "Sample on",
  sampleHint: "Local development preview using sample data",
  from: "From",
  to: "To",
  faculty: "Faculty",
  year: "Year",
  gender: "Gender",
  goal: "Relationship Goal",
  onboarding: "Profile setup",
  account: "Account status",
  interest: "Interest",
  any: "Any",
  search: "Search or select an interest",
  clear: "Clear interest",
  noMatch: "No matching interests",
  applied: "Active:",
  reset: "Reset",
  remove: "Remove filter",
  scopeAudience:
    "Showing users who signed up from {from} to {to} (Bangkok time, GMT+7).",
  scopeDecks:
    "Showing daily decks sent from {from} to {to} (GMT+7). Profile filters match the person receiving the deck.",
  metrics: "Key metrics",
  few: "Fewer than 5 matching users in this date range",
  subtract: "Hidden because one group has fewer than 5 users",
  onlyComplete: "Showing completed profiles only",
  onlyIncomplete: "Showing unfinished profiles only",
  previous: "Previous period:",
  incomplete: "Unfinished:",
  rate: "complete",
  paused: "paused",
  pausedNow: "Paused:",
  noSplit: "Hidden when either group has fewer than 5 users",
  oneOnboarding:
    "Set Profile setup to Any to compare completed vs. unfinished",
  oneAccount: "Set Account status to Any to compare active vs. paused",
  peakDay: "Peak day:",
  perDay: "/ day",
  days: "days",
  of: "of",
  across: "Across all {days} days in range",
  signups: "Signups",
  onboarded: "Completed profile",
  goals: "Relationship Goals",
  academic: "Academic Year",
  open: "Open to anyone",
  cohort: "% of users",
  demand: "% of filter picks (users can pick multiple)",
  less: "Show less",
  all: "Show all",
  median: "Median:",
  years: "yrs",
  multi: "Multi-select",
  top: "Top 15",
  category: "By Category",
  groups: "Interest groups",
  peak: "Peak:",
  weighted: "Overall",
  completedLabel: "Finished decks:",
  slots: "Total profiles shown:",
  range: "Range:",
  profiles: "profiles",
  visible: "visible days",
  show: "Show table",
  hide: "Hide table",
  date: "Date",
  generated: "Decks sent",
  completed: "Finished",
  completion: "Finish rate",
  unfinished: "Unfinished",
  candidate: "Profiles shown",
  averageSize: "Avg. profiles / deck",
  weightedTotal: "Total / Overall avg",
  weightedAverage: "Overall avg",
  help: {
    "filter.semester": {
      title: "This Semester",
      subtitle: "Chula calendar",
      popover:
        "From the start of the current Chula term through today: Sem 1 (Aug–Dec), Sem 2 (Jan–May), or Summer (Jun–Jul).",
    },
    "kpi.total": {
      title: "Total signups",
      subtitle: "All signups (completed + unfinished profiles)",
      popover:
        "The badge compares signups against the previous period of the same length.",
      privacyNote:
        "Totals may be hidden if showing them could reveal a group with fewer than 5 users.",
    },
    "kpi.onboarded": {
      title: "Completed profiles",
      subtitle: "Finished profile setup",
      popover:
        "Share of signups who finished setting up their profile (onboarded) and are ready to match.",
    },
    "kpi.active": {
      title: "Active accounts",
      subtitle: "Open for matching now",
      popover:
        "Accounts currently active and not paused. The badge shows the share currently taking a break (paused).",
    },
    "kpi.daily": {
      title: "Avg. daily signups",
      subtitle: "Avg. on days with 5+ signups",
      popover:
        "Average across days with at least 5 signups. Quiet days (<5) are hidden for privacy, which can make this average look higher.",
    },
    "chart.funnel": {
      title: "Daily Signups vs. Completed Profiles",
      subtitle: "Daily counts · Dashed bars mean hidden (<5)",
      popover:
        "A dashed bar means fewer than 5 users that day (hidden for privacy). Signups and completed profiles can differ on the same day when users finish setup later.",
    },
    "chart.values": {
      title: "Top Values",
      subtitle: "Share of all picks (users can pick multiple)",
      popover:
        "What matters most to users in a match. Each person can choose several values, so percentages are out of all shown picks.",
    },
    "section.preferences": {
      title: "Users vs. Preferences",
      subtitle: "Compare who's on CUpid with who people want to match with",
      popover:
        "Pink bars show who signed up (each user counted once). Purple bars show what users pick in their match filters (users can choose multiple options). 'Open to anyone' counts users who didn't set a restriction.",
    },
    "chart.age": {
      title: "Age Groups",
      subtitle: "Users grouped by age",
      popover: "Median marks the middle age of users in this view.",
    },
    "chart.interests": {
      title: "Top Interests",
      subtitle: "Most picked hobbies & interests",
      popover:
        "Users can pick multiple interests. Switch to 'By Category' to browse all interests grouped by topic.",
    },
    "kpi.generated": {
      title: "Decks sent",
      subtitle: "Total daily decks sent to users",
      popover:
        "1 deck = 1 person's daily batch of match profiles. If the same user receives a deck on 5 days, it counts as 5 decks.",
      privacyNote: "Days with fewer than 5 decks are hidden for privacy.",
    },
    "kpi.completion": {
      title: "Finish rate",
      subtitle: "Share of decks where every profile was viewed",
      popover:
        "Finished decks divided by total decks sent across visible days (overall average weighted by daily volume).",
    },
    "kpi.size": {
      title: "Avg. profiles per deck",
      subtitle: "Profiles shown in each deck",
      popover:
        "Average number of match profiles included in a user's daily deck across visible days.",
    },
    "kpi.volume": {
      title: "Avg. decks / day",
      subtitle: "Avg. on days with 5+ decks",
      popover:
        "Total decks sent divided by the number of visible days (days with at least 5 decks).",
    },
    "chart.delivery": {
      title: "Daily Decks Sent vs. Finished",
      subtitle: "Decks on left · Finish rate % on right",
      popover:
        "Light pink bars show all decks sent. Darker pink bars inside show decks where the user viewed every profile. The purple line tracks daily finish rate (%).",
    },
    "chart.trend": {
      title: "Profiles per Deck Over Time",
      subtitle: "Average deck size each day",
      popover:
        "Shows whether users are getting full or smaller decks each day. The dashed line is the overall average.",
    },
    "chart.slots": {
      title: "Total Profiles Shown",
      subtitle: "Profile cards shown across all decks each day",
      popover:
        "Counts every profile card shown inside a daily deck that day. One person's profile can appear in multiple users' decks.",
    },
    "chart.table": {
      title: "Day-by-day deck summary",
      subtitle: "Daily numbers and overall totals",
      popover:
        "Includes visible days only (5+ decks). Finish rate and deck size are overall averages weighted by daily deck volume.",
    },
  },
} satisfies Messages;
