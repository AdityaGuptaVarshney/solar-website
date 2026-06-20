// ============================================================================
// SOLARA — content + media for the Tesla-style solar landing page.
//
// ⚠️  MEDIA NOTICE: the image/video URLs below point at Tesla's CDN
// (digitalassets.tesla.com). They are Tesla's COPYRIGHTED, TRADEMARKED assets,
// referenced here only to reproduce the layout for preview. REPLACE every URL in
// `img()` / `MEDIA` with your own or properly-licensed photography + video before
// any real or commercial use. (Hotlinks may also stop working at any time.)
//
// All marketing copy below is original, written for SOLARA.
// ============================================================================

const IMG = 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto'
const VID = 'https://digitalassets.tesla.com/tesla-contents/video/upload/f_auto,q_auto'

// build a responsive {desktop, tablet, mobile} set from a base name
const img = (base) => ({
  desktop: `${IMG}/${base}-Desktop.jpg`,
  tablet: `${IMG}/${base}-Tablet.jpg`,
  mobile: `${IMG}/${base}-Mobile.jpg`,
})

export const BRAND = {
  name: 'SOLARA',
  tagline: 'Power your home with the sun.',
}

export const NAV = [
  { label: 'Save', href: '#save' },
  { label: 'Design', href: '#sleek' },
  { label: 'System', href: '#install' },
  { label: 'Backup', href: '#grid' },
  { label: 'App', href: '#app' },
  { label: 'Order', href: '#end' },
]

export const CTAS = [
  { text: 'Order Now', href: '#end', variant: 'primary' },
  { text: 'Schedule a Consultation', href: '#power', variant: 'secondary' },
]

export const HERO = {
  id: 'hero',
  theme: 'dark',
  video: `${VID}/Solar-Panel-Hero-Desktop.mp4`,
  poster: `${IMG}/solar-panels-hero-poster-desktop.jpg`,
  heading: 'Home Solar Panels',
  sub: 'Generate your own clean energy, lower your electric bill, and power your home for decades.',
  ctas: CTAS,
}

export const SAVE = {
  id: 'save',
  eyebrow: 'Savings',
  media: img('Solar-Panels-Save'),
  heading: 'Save on Electricity Bills',
  intro:
    'Produce your own clean energy from the sun and watch your monthly bill drop. Add a SOLARA battery to store what you generate and use it whenever you need it. With flexible financing, tax incentives, and low monthly payments, going solar has never been more affordable.',
  features: [
    {
      icon: 'dollar',
      title: 'Monthly Bill Savings',
      text: 'Offset most of your electricity costs and protect yourself from rising utility rates for years to come.',
    },
    {
      icon: 'percent',
      title: 'Tax Incentives',
      text: 'Qualify for federal, state, and local incentives that can significantly lower the cost of your installation.',
    },
    {
      icon: 'leaf',
      title: 'Sustainable Energy',
      text: 'Power your home with clean, renewable energy straight from the sun — no emissions, no fuel.',
    },
  ],
}

export const SLEEK = {
  id: 'sleek',
  eyebrow: 'Design',
  media: img('Solar-Panels-Sleek'),
  heading: 'Sleek and Durable',
  intro:
    'Our panels bring a clean, modern look to any roof. Low-profile mounting sits them close to the roofline with skirts that blend into your home, and a 25-year warranty backs hardware built to stay weatherproof and keep producing for decades.',
  // display order matches Tesla's: slide 1, 2, 4, 3
  slides: [
    {
      media: img('Solar-Panels-Sleek-Carousel-Slide-1'),
      title: 'Refined Aesthetic',
      text: 'Edge-to-edge black cells create a uniform, monochromatic finish that reads as part of your roof.',
    },
    {
      media: img('Solar-Panels-Sleek-Carousel-Slide-2'),
      title: 'More Energy',
      text: 'More power zones than a traditional panel mean you keep generating, even in partial shade.',
    },
    {
      media: img('Solar-Panels-Sleek-Carousel-Slide-4'),
      title: 'Low Profile',
      text: 'Integrated mounting and skirts keep panels close to the roof with no visible fasteners.',
    },
    {
      media: img('Solar-Panels-Sleek-Carousel-Slide-3'),
      title: 'Easy Installation',
      text: 'A streamlined install reduces labor time and minimizes the impact to your roof.',
    },
  ],
}

export const INSTALL = {
  id: 'install',
  eyebrow: 'Complete system',
  media: img('Solar-Panels-Install'),
  heading: 'One Integrated Energy System',
  intro:
    'Generate, use, store, and charge — all with one connected clean-energy system. Every SOLARA product works together to optimize your energy and savings while shrinking your footprint.',
  features: [
    { icon: 'sun', title: 'Generate Energy', text: 'Make your own clean power whenever the sun is shining with SOLARA panels.' },
    { icon: 'bolt', title: 'Use Energy', text: 'Run everything from your lights to your laptop on the energy you produce.' },
    { icon: 'battery', title: 'Store Any Extra', text: 'Save surplus energy in a SOLARA battery for nights, outages, and peak-price hours.' },
    { icon: 'plug', title: 'Charge Your EV', text: 'Charge your electric vehicle at home with clean energy from your own roof.' },
  ],
}

export const GRID = {
  id: 'grid',
  eyebrow: 'Backup power',
  media: img('Solar-Panels-Grid'),
  heading: 'Grid Goes Down, Lights Stay On',
  intro:
    'Your panels turn sunlight into power for your home. Paired with a SOLARA home battery, you can store the energy you don’t use — and keep your lights on automatically the moment the grid goes out.',
  ctas: CTAS,
}

export const APP = {
  id: 'app',
  eyebrow: 'Monitoring',
  media: img('Solar-Panels-App'),
  heading: 'Manage Everything in the SOLARA App',
  intro: 'Pair your panels with a SOLARA battery and the app puts your entire energy system in your pocket.',
  features: [
    { icon: 'sliders', title: 'Customize Preferences', text: 'Choose whether to optimize your energy for savings, backup protection — or both.' },
    { icon: 'activity', title: 'Monitor Energy Flow', text: 'See how much you’re generating, how it’s being used, and how much you’re saving.' },
    { icon: 'bell', title: 'Get Urgent Alerts', text: 'Receive system status updates and alerts about grid outages or severe weather.' },
  ],
}

export const POWER = {
  id: 'power',
  eyebrow: 'How it works',
  media: img('Solar-Panels-Power'),
  heading: 'Getting to Power On',
  intro:
    'From order to power on, our team and certified installers guide you through every step. Schedule a virtual consultation to learn more about going solar with SOLARA.',
  features: [
    {
      icon: 'pencil',
      title: 'From Order to Design',
      text: 'Share a few details about your home and energy use. We design a system that fits your roof and your goals — now and in the future.',
    },
    {
      icon: 'home',
      title: 'From Install to Power On',
      text: 'Most installations finish within a few weeks. We handle the permits and utility approvals for you, with support the whole way.',
    },
    {
      icon: 'shield',
      title: 'From Day One Onward',
      text: 'Your panels come with a 25-year warranty, and our support team is here for the entire lifetime of your system.',
    },
  ],
}

export const END = {
  id: 'end',
  theme: 'dark',
  media: {
    desktop: `${IMG}/Solar-Panels-End-Desktop-Poster.jpg`,
    tablet: `${IMG}/Solar-Panels-End-Tablet-Poster.jpg`,
    mobile: `${IMG}/Solar-Panels-End-Mobile-Poster.jpg`,
  },
  heading: 'Order Your Solar Panels',
  sub: 'Start generating clean energy and lowering your power bill today.',
  ctas: CTAS,
}

export const FOOTER_LINKS = [
  'SOLARA © 2026',
  'Privacy & Legal',
  'Contact',
  'Careers',
  'Locations',
  'Support',
  'Investor Relations',
]
