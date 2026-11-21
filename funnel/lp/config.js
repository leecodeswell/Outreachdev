/* =====================================================================
   CLIENT CONFIG  —  edit this one file per client. Pages A and B both read it.
   ===================================================================== */
window.LP_CONFIG = {
  companyName:   "Company Name",
  logoUrl:       "",                      // e.g. "logo.png" (light/white version for the top bar). "" = initials badge
  brandColor:    "#1C1F23",               // top bar color = the client's brand color
  brandText:     "#FFFFFF",               // logo/phone color on the top bar
  phone:         "(515) 555-0123",
  phoneHref:     "+15155550123",          // digits only, used for tap-to-call
  city:          "Ankeny",

  // Page B hero
  headline:      "Roofing and siding for Ankeny homeowners",
  subheadline:   "Free inspection with photos and a written quote.",
  ctaText:       "Get a Quote",  // main hero button, e.g. "Get a Quote"
  heroImage:     "",                      // e.g. "hero.jpg" — a real job photo. "" = plain dark hero

  // Page A
  quizHeadline:  "Tell us about your project",
  quizSub:       "Three quick questions and we'll reach out with next steps.",

  // Google rating (shown plainly in gold)
  reviewRating:  "5.0",
  reviewCount:   "00",
  reviewQuote:   "Customer review goes here.",
  reviewName:    "Customer Name",
  responseTime:  "one business day",

  calendarUrl:   "",                      // Google Calendar appointment-schedule embed URL
  formEndpoint:  "",                      // Apps Script web-app URL. "" = test mode

  // Q1 — type of project (swap per client). icon = file name in icons3d/ (3D grayscale, see README)
  projectOptions: [
    { label: "Roofing",  icon: "house" },
    { label: "Siding",   icon: "brick" },
    { label: "Gutters",  icon: "droplet" },
    { label: "Other",    icon: "toolbox" }
  ],
  // Q2 — scope of help
  scopeOptions: [
    { label: "Full replacement", icon: "building_construction" },
    { label: "Repair",           icon: "wrench" },
    { label: "Storm damage",     icon: "cloud_with_lightning_and_rain" },
    { label: "Not sure yet",     icon: "red_question_mark" }
  ],
  // Q3 — timeline
  timeOptions: [
    { label: "As soon as possible", icon: "high_voltage" },
    { label: "Within 1–3 months",   icon: "calendar" },
    { label: "3+ months out",       icon: "alarm_clock" },
    { label: "Just exploring",      icon: "magnifying_glass_tilted_left" }
  ]
};
