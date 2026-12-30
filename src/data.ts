// Live links are filled in. Remaining TODOs (upwork / fiverr) are added
// automatically once those profiles exist — the UI hides empty links.

export interface Project {
  index: string
  kicker: string
  title: string
  description: string
  highlights: string[]
  tags: string[]
  image: string
  imageAlt: string
  caption: string
  portrait?: boolean
  links: { label: string; url: string; primary?: boolean }[]
}

export const site = {
  name: 'Tianyu',
  role: 'Frontend Developer · Vue Specialist',
  email: '3657460668@qq.com',
  github: 'https://github.com/wangtianyu6',
  upwork: '', // TODO: add Upwork profile URL after signing up
  fiverr: 'https://www.fiverr.com/wangtianyu6' // TODO: add Fiverr profile URL after signing up
}

export const fiverrGigs = [
  {
    title: 'Vue / Nuxt bug fixes & migration',
    price: 'from $35',
    url: 'https://www.fiverr.com/wangtianyu6/fix-vue-or-nuxt-bugs-migrate-vue-2-to-3-and-optimize-performance'
  },
  {
    title: 'Vue 3 admin dashboards',
    price: 'from $150',
    url: 'https://www.fiverr.com/wangtianyu6/build-a-vue-3-admin-dashboard-or-internal-tool-with-your-api'
  },
  {
    title: 'Chrome extensions (Manifest V3)',
    price: 'from $80',
    url: 'https://www.fiverr.com/wangtianyu6/develop-a-custom-chrome-extension-for-your-workflow'
  },
  {
    title: 'React / Next.js landing pages',
    price: 'from $90',
    url: 'https://www.fiverr.com/wangtianyu6/build-a-fast-responsive-react-or-nextjs-landing-page-in-48h'
  }
]

export const marqueeItems = [
  'Vue 3',
  'Nuxt',
  'TypeScript',
  'Vue 2 → 3 migration',
  'Admin dashboards',
  'Bug fixes',
  'Figma → code',
  'Chrome extensions',
  'React / Next.js',
  'Performance'
]

export const projects: Project[] = [
  {
    index: '01',
    kicker: 'Vue 3 Admin Dashboard',
    title: 'ShopAdmin',
    description:
      'A production-style admin panel: authentication, analytics, order management and user CRUD — responsive from desktop down to mobile.',
    highlights: [
      'Dashboard with stat cards and a resize-aware ECharts wrapper',
      'Orders: search, status filter, pagination and a detail drawer with live status updates',
      'Users: validated create/edit dialog and confirm-to-delete flow',
      'TypeScript strict mode, route guards and a slide-in mobile sidebar'
    ],
    tags: ['Vue 3', 'TypeScript', 'Vite', 'Pinia', 'Element Plus', 'ECharts'],
    image: '/screenshots/admin-dashboard.png',
    imageAlt: 'ShopAdmin dashboard with stat cards, revenue chart and recent orders table',
    caption: 'Fig. 01 — Dashboard overview',
    links: [
      { label: 'Live demo ↗', url: 'https://wangtianyu-admin.netlify.app', primary: true },
      { label: 'Source code ↗', url: 'https://github.com/wangtianyu6/demo-admin' }
    ]
  },
  {
    index: '02',
    kicker: 'Chrome Extension · Manifest V3',
    title: 'Save & Note',
    description:
      'Select text on any page, right-click, and it is saved. A small tool with a tight permissions model, zero network calls and everything stored locally.',
    highlights: [
      'Right-click menu captures the selection, page title, URL and timestamp',
      'Vue 3 popup with live search, one-click copy, delete and JSON export',
      'Toolbar badge stays in sync with the saved note count',
      'Only contextMenus + storage permissions — no host access, no content scripts'
    ],
    tags: ['Manifest V3', 'Vue 3', 'TypeScript', 'Vite', 'chrome.storage'],
    image: '/screenshots/ext-popup.png',
    imageAlt: 'Save & Note extension popup listing saved notes with search and export',
    caption: 'Fig. 02 — Popup notes list',
    portrait: true,
    links: [
      {
        label: 'Install guide ↗',
        url: 'https://github.com/wangtianyu6/demo-chrome-ext#build--load',
        primary: true
      },
      { label: 'Source code ↗', url: 'https://github.com/wangtianyu6/demo-chrome-ext' }
    ]
  }
]

export const services = [
  {
    num: '01',
    name: 'Vue / Nuxt development',
    desc: 'Dashboards, internal tools and customer portals — Vue 2 & 3, Nuxt, Pinia, Element Plus.',
    price: 'from $150'
  },
  {
    num: '02',
    name: 'Bug fixing & migrations',
    desc: 'Production bugs, Vue 2 → 3 upgrades, build and dependency upgrades. Root cause, not symptoms.',
    price: 'from $35'
  },
  {
    num: '03',
    name: 'Figma to code',
    desc: 'Pixel-accurate, responsive Vue or React pages built from reusable components.',
    price: 'from $70'
  },
  {
    num: '04',
    name: 'Chrome extensions',
    desc: 'Small, focused Manifest V3 tools for your workflow — minimal permissions, clean source.',
    price: 'from $80'
  },
  {
    num: '05',
    name: 'React / Next.js pages',
    desc: 'Landing pages, marketing sites and scoped Next.js app features.',
    price: 'from $90'
  }
]

export const steps = [
  {
    num: '01',
    title: 'Tell me in writing',
    body: 'Send the repo, the error or the Figma link. Text and screenshots are enough — no calls required.'
  },
  {
    num: '02',
    title: 'Get a fixed plan',
    body: 'You receive a clear scope, a fixed price and a delivery date before any work starts.'
  },
  {
    num: '03',
    title: 'Review early, ship calm',
    body: 'Work arrives in small, reviewable steps with a short written explanation and a README.'
  }
]
