export const NAV_LINKS = [
  { label: "Pricing", href: "#pricing" },
  { label: "Resources", href: "#faq" },
] as const;

export const LOGOS = [
  "next",
  "Prismatic",
  "Webflow",
  "Glitter",
  "Lunar",
  "Kinetic",
] as const;

export const FEATURE_TABS = [
  {
    id: "meditation",
    label: "Meditation",
    heading: "Guided Meditation Sessions",
    body: "Let your body sink deeper into stillness… Release the weight of today, knowing that rest is not a luxury; it is a gift. With every breath, find peace and belonging.",
  },
  {
    id: "journaling",
    label: "Journaling",
    heading: "Reflective Journaling",
    body: "Use tags to set the mood, and let AI help you uncover what's on your mind. Write freely, reflect deeply, and discover patterns in your thoughts.",
  },
  {
    id: "soundscapes",
    label: "Soundscapes",
    heading: "Ambient Soundscapes",
    body: "Immerse yourself in calming ambient sounds designed to help you focus, relax, or drift into restful sleep. From rain to ocean waves to forest sounds.",
  },
  {
    id: "breathwork",
    label: "Breathwork",
    heading: "Breathing Exercises",
    body: "Follow guided breathing patterns to reduce stress, increase focus, and bring your nervous system into balance. Simple techniques with powerful results.",
  },
] as const;

export const JOURNAL_CARDS = [
  {
    title: "Guided Journeys",
    description:
      "Follow structured prompts designed by therapists to explore your thoughts and emotions with clarity.",
  },
  {
    title: "Replay Anytime",
    description:
      "Revisit past sessions and journal entries to track your growth and celebrate your progress over time.",
  },
  {
    title: "Mindful Journaling",
    description:
      "Combine meditation with writing to deepen your self-awareness and build a consistent reflection practice.",
  },
  {
    title: "Soundscapes",
    description:
      "Pair your journaling with ambient sounds that set the mood and help you stay present in the moment.",
  },
] as const;

export const PRICING_PLANS = [
  {
    name: "Pro Plan",
    description:
      "All the essentials to start your mindfulness journey with daily guided sessions.",
    price: 29,
    features: [
      "Unlimited guided meditation sessions",
      "Full soundscape library access",
      "Daily mindfulness reminders",
      "Basic journaling with prompts",
      "Progress tracking dashboard",
      "Community forum access",
    ],
    highlighted: true,
  },
  {
    name: "Pro Plus",
    description:
      "Everything in Pro, plus advanced AI features and personalized coaching insights.",
    price: 29,
    features: [
      "Everything in Pro Plan",
      "AI-powered journal insights",
      "Personalized session recommendations",
      "Advanced breathing exercises",
      "Sleep stories and wind-down routines",
      "Priority support and early features",
    ],
    highlighted: false,
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    date: "Joined March 2025",
    quote:
      "Using this meditation app has completely changed my nights. I used to toss and turn for hours, but now I drift off in minutes. The guided sessions are so peaceful and calming, and I wake up feeling more refreshed than ever. I tell everyone I know about this app — it's been a life-changer for me.",
    rating: 5,
  },
  {
    name: "James Kowalski",
    date: "Joined January 2025",
    quote:
      "I've tried other meditation apps, but Jurny feels more personal somehow. The AI features they have make it feel like my own personalized mindfulness coach. I've noticed real improvements in my focus at work and my ability to stay present with my family in the evenings.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    date: "Joined February 2025",
    quote:
      "As someone who struggled with anxiety for years, finding this app was a turning point. The breathing exercises and soundscapes have given me tools I actually use every day. My therapist even noticed the difference. I genuinely look forward to my morning sessions now.",
    rating: 5,
  },
] as const;

export const FAQ_ITEMS = [
  {
    question:
      "How long does it usually take for the money to reach my recipient after I send it?",
    answer:
      "Most sessions are designed to work within 5-15 minutes, making it easy to fit mindfulness into even the busiest schedule. Longer guided journeys are available for deeper practice when you have more time.",
  },
  {
    question:
      "Are there any hidden charges or extra fees when sending money abroad?",
    answer:
      "No hidden charges. Our pricing is transparent — what you see on the pricing page is exactly what you pay. You can cancel anytime with no penalties or surprise fees.",
  },
  {
    question:
      "Which countries or regions can I send money to using this service?",
    answer:
      "Medoo is available worldwide on iOS and Android. You can access your account from any device, anywhere in the world, with full feature availability.",
  },
  {
    question:
      "Is my personal and financial information safe when using this platform to send money abroad?",
    answer:
      "Your data is protected with bank-level encryption. We never share your personal information with third parties, and all journal entries are end-to-end encrypted for your privacy.",
  },
  {
    question:
      "Does it deliver better to different countries and offer competitive exchange rates?",
    answer:
      "We continuously update our content library with new meditations, soundscapes, and journaling prompts. Our AI adapts recommendations based on your progress and preferences.",
  },
  {
    question:
      "Can I track my money transfer in real-time to know the status of my transactions?",
    answer:
      "Yes! Our progress tracking dashboard lets you see your meditation streaks, journal entry history, mood patterns, and overall mindfulness journey in real-time.",
  },
] as const;

export const FOOTER_LINKS = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "Help Center", href: "#" },
      { label: "Community", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Cookies", href: "#" },
      { label: "Licenses", href: "#" },
    ],
  },
] as const;
