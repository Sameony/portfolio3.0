import swOrders from '../images/projects/shelfwise/orders.webp'
import swInventory from '../images/projects/shelfwise/inventory.webp'
import swRoutes from '../images/projects/shelfwise/routes.webp'
import swDashboard from '../images/projects/shelfwise/dashboard.webp'
import mmStorefront from '../images/projects/maplemill/storefront.webp'
import mmDashboard from '../images/projects/maplemill/dashboard.webp'
import mmInvoices from '../images/projects/maplemill/invoices.webp'
import mmInventory from '../images/projects/maplemill/inventory.webp'
import nlStaff from '../images/projects/northline/staff.webp'
import nlSchedule from '../images/projects/northline/sms-schedule.webp'
import nlRoles from '../images/projects/northline/roles.webp'
import dentalHome from '../images/projects/dental/home.webp'
import constructionHome from '../images/projects/construction/home.webp'
import dealershipAdmin from '../images/projects/dealership-saas/admin.webp'
import automotiveSms from '../images/projects/automotive-crm/sms.webp'
import wellnessCover from '../images/projects/wellness-app/feature-graphic.webp'

export interface Screenshot {
  src: string
  caption: string
}

function screenshots(modules: Record<string, string>): Screenshot[] {
  return Object.keys(modules)
    .sort()
    .map((path) => {
      const name = path.split('/').pop()!.replace(/^\d+-/, '').replace(/\.\w+$/, '')
      return {
        src: modules[path],
        caption: name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      }
    })
}

export interface DemoAccount {
  role: string
  email: string
  note: string
}

export interface DemoEntry {
  label: string
  url: string
  accounts: DemoAccount[]
}

export interface FeaturedProject {
  id: string
  name: string
  kind: string
  summary: string
  built: string[]
  stack: string[]
  host: string
  shots: Screenshot[]
  entries: DemoEntry[]
  note?: string
}

export const DEMO_PASSWORD = 'demo1234'

export const featured: FeaturedProject[] = [
  {
    id: 'shelfwise',
    name: 'Shelfwise',
    kind: 'Logistics and inventory CRM',
    summary:
      'Operations system for a business that sells, stocks and delivers its own products. Sales, warehouse and delivery staff work in one app, and each person only gets the actions their job needs.',
    built: [
      'Permissions per user, not just per role. An admin can switch off a single action, like exporting a report, for one person. Checked in the service layer on every request.',
      'Order lifecycle from quote to delivery, with payments, PDF invoices and status changes gated by permission.',
      'Barcode inventory across warehouses and locations, with moves, holds, damaged stock and CSV bulk import.',
      'Delivery routes and appointments on a drag-and-drop calendar, plus sales dashboards that export to Excel and PDF.',
    ],
    stack: ['React', 'TypeScript', 'MobX', 'Node', 'Express', 'MongoDB', 'FullCalendar'],
    host: 'shelfwise-crm.vercel.app',
    shots: [
      { src: swOrders, caption: 'Orders' },
      { src: swInventory, caption: 'Inventory' },
      { src: swRoutes, caption: 'Delivery routes' },
      { src: swDashboard, caption: 'Sales dashboard' },
    ],
    entries: [
      {
        label: 'Staff app',
        url: 'https://shelfwise-crm.vercel.app/login',
        accounts: [
          { role: 'Admin', email: 'admin@shelfwise.demo', note: 'Every module' },
          { role: 'Sales manager', email: 'sales@shelfwise.demo', note: 'Customers, orders, appointments' },
          { role: 'Warehouse lead', email: 'warehouse@shelfwise.demo', note: 'Products, stock, suppliers, routes' },
        ],
      },
    ],
  },
  {
    id: 'maplemill',
    name: 'Maple & Mill',
    kind: 'Wholesale trade platform',
    summary:
      "A furniture importer's wholesale business in one system: a catalogue and ordering portal for retail dealers, and a back office for stock, invoicing and freight.",
    built: [
      'Two portals on one API. Dealers browse the catalogue and place orders, staff approve them, and pricing fields are hidden by role.',
      'Inventory with racks, inbound containers, cycle counts and a separate lifecycle for damaged stock. Orders and stock levels change together inside a MongoDB transaction.',
      'Invoices, payments, credit memos and packing slips, all printable as styled PDFs.',
      'A catalogue of thousands of items that stays quick: virtualised lists, React Query caching, Sharp thumbnails and route-level code splitting.',
    ],
    stack: ['React', 'TypeScript', 'React Query', 'MobX', 'Node', 'MongoDB', 'Sharp'],
    host: 'maplemill.vercel.app',
    shots: [
      { src: mmDashboard, caption: 'Back office' },
      { src: mmStorefront, caption: 'Dealer storefront' },
      { src: mmInvoices, caption: 'Invoices' },
      { src: mmInventory, caption: 'Inventory' },
    ],
    entries: [
      {
        label: 'Dealer storefront',
        url: 'https://maplemill.vercel.app/login',
        accounts: [{ role: 'Dealer', email: 'dealer@maplemill.demo', note: 'Catalogue, cart, order history' }],
      },
      {
        label: 'Back office',
        url: 'https://maplemill.vercel.app/admin/login',
        accounts: [
          { role: 'Admin', email: 'admin@maplemill.demo', note: 'Everything, including users and pricing' },
          { role: 'Office', email: 'office@maplemill.demo', note: 'Day-to-day operations' },
        ],
      },
    ],
  },
  {
    id: 'northline',
    name: 'Northline',
    kind: 'Crew operations and SMS',
    summary:
      'Crew management for a logistics staffing company: who works where, what equipment each person holds, and a two-way text line to every worker.',
    built: [
      'Staff records across departments and warehouses, colour-coded roles, and equipment issued and returned against each person.',
      'A separate messaging service for two-way SMS over Twilio, group broadcasts, scheduled sends and multi-step sequences for new hires.',
      'Scheduled messages run through a Redis-backed Bull queue with retries, so nothing is lost when the service restarts. Opt-outs are tracked and respected.',
      'Delivery status and new replies pushed to the dashboard over Socket.io.',
    ],
    stack: ['React', 'TypeScript', 'MobX', 'Node', 'Twilio', 'Bull', 'Redis', 'Socket.io'],
    host: 'northline-ops.vercel.app',
    shots: [
      { src: nlStaff, caption: 'Staff' },
      { src: nlSchedule, caption: 'Scheduled SMS' },
      { src: nlRoles, caption: 'Roles' },
    ],
    entries: [
      {
        label: 'Operations app',
        url: 'https://northline-ops.vercel.app/login',
        accounts: [
          { role: 'Admin', email: 'admin@northline.example.com', note: 'Users and messaging settings' },
          { role: 'Coordinator', email: 'coordinator@northline.example.com', note: 'Staff, loans, the shift SMS line' },
          { role: 'Recruiter', email: 'recruiter@northline.example.com', note: 'New hires and their sequences' },
        ],
      },
    ],
    note: 'No texts leave the demo, and Vercel has no websockets, so live updates are polled instead.',
  },
]

export interface OtherProject {
  id: string
  name: string
  kind: string
  description: string
  stack: string[]
  link?: string
  linkNote?: string
  cover?: string
  coverPosition?: string
  apps?: string[]
  gallery?: Screenshot[]
}

export const otherWork: OtherProject[] = [
  {
    id: 'delivery',
    name: 'On-demand delivery platform',
    kind: 'Delivery, Canada and Australia',
    description:
      'Customer, driver and merchant apps with an admin panel. Live GPS tracking, distance-based order routing, driver identity checks and automatic payouts through Stripe Connect.',
    stack: ['React Native', 'Expo', 'Node', 'Socket.io', 'Stripe Connect'],
    apps: ['Customer app', 'Driver app', 'Merchant app', 'Merchant web', 'Admin panel', 'API and sockets'],
  },
  {
    id: 'wellness',
    name: 'Kabbalah Codes',
    kind: 'Wellness app',
    description:
      'iOS, Android and web app with four Claude-powered features grounded by a self-built RAG pipeline, native App Store and Google Play billing, and an admin CMS.',
    stack: ['React Native', 'Claude API', 'RAG', 'Node', 'In-app purchases'],
    link: 'https://www.soulcodeapplication.com',
    cover: wellnessCover,
    coverPosition: 'left center',
    gallery: screenshots(
      import.meta.glob<string>('../images/projects/wellness-app/[0-9][0-9]-*.png', {
        eager: true,
        import: 'default',
      }),
    ),
  },
  {
    id: 'dealership',
    name: 'Dealer management SaaS',
    kind: 'Automotive',
    description:
      'Multi-tenant platform for car dealerships with isolated data per tenant, a franchise to sales-rep hierarchy, Cargurus inventory syndication and signed documents.',
    stack: ['React', 'TypeScript', 'Node', 'MongoDB'],
    link: 'https://liquid.tamarind.cloud',
    cover: dealershipAdmin,
  },
  {
    id: 'automotive-crm',
    name: 'Automotive lead CRM',
    kind: 'Automotive, Australia',
    description:
      'Lead pipeline for a car-buying business, wired into eight services including Twilio, Gmail, DocuSign and a vehicle data API. A separate service schedules every SMS and email.',
    stack: ['React', 'Node', 'Twilio', 'Bull', 'DocuSign'],
    link: 'https://buythecar.com.au',
    cover: automotiveSms,
  },
  {
    id: 'construction',
    name: 'Design Associates',
    kind: 'Construction firm site and CMS',
    description:
      'Next.js 15 site with separate desktop and mobile layouts, a careers portal with application tracking, and an admin panel backed by an FFmpeg video pipeline.',
    stack: ['Next.js 15', 'Framer Motion', 'Node', 'FFmpeg'],
    link: 'https://designassociates.in',
    cover: constructionHome,
  },
  {
    id: 'dental',
    name: 'SmileDesign Dental',
    kind: 'Healthcare marketing',
    description:
      'Marketing and booking site for a dental group. Location pages for each clinic, treatment pages built for local search, and deposits through Stripe.',
    stack: ['React', 'TypeScript', 'Radix UI', 'Stripe'],
    link: 'https://smiledesign.ca',
    linkNote: 'Canada and US only',
    cover: dentalHome,
  },
]
