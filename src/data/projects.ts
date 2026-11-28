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
import kProject from '../images/projects/kestrel/project.webp'
import kAttendance from '../images/projects/kestrel/attendance.webp'
import kTickets from '../images/projects/kestrel/tickets.webp'
import kPortal from '../images/projects/kestrel/portal.webp'
import dentalHome from '../images/projects/dental/home.webp'
import constructionHome from '../images/projects/construction/home.webp'
import dealershipAdmin from '../images/projects/dealership-saas/admin.webp'
import carboysHome from '../images/projects/carboys/home.webp'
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
  intro?: string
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
      'About 55 action-level permissions, like viewing cost prices or cancelling an order, that admins combine into roles. Checked against the database on every request, so a change applies immediately.',
      'Order lifecycle from quote to delivery, with payments, PDF invoices and status changes gated by permission.',
      'Barcode inventory across warehouses and locations for a 1,000+ product catalogue, with moves, holds, damaged stock and CSV bulk import.',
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
    kind: 'Furniture storefront and trade platform',
    summary:
      "A furniture importer's public storefront, where anyone can browse collections and get in touch. Approved dealers sign in to see prices and order at their own trade discount, and staff run stock, invoicing and freight from a back office on the same API.",
    built: [
      'A storefront open to everyone: collections by room, product pages with variants and sets, and search, with ordering unlocked once a dealer signs in.',
      'Staff and dealers live in separate user collections with separate auth, so neither token works on the other side. Staff approve dealer orders, and cost prices are hidden from sales staff.',
      'Inventory with racks, inbound containers, cycle counts and a separate lifecycle for damaged stock. Every multi-document write runs inside a MongoDB transaction.',
      'Invoices, payments, credit memos and packing slips, all printable as styled PDFs.',
      'A catalogue of thousands of items that stays quick: one aggregation returns each page and its total count, hot stock totals are cached on the server, and uploads are converted to WebP with Sharp.',
    ],
    stack: ['React', 'TypeScript', 'React Query', 'MobX', 'Node', 'MongoDB', 'Sharp'],
    host: 'maplemill.vercel.app',
    shots: [
      { src: mmStorefront, caption: 'Storefront' },
      { src: mmDashboard, caption: 'Back office' },
      { src: mmInvoices, caption: 'Invoices' },
      { src: mmInventory, caption: 'Inventory' },
    ],
    entries: [
      {
        label: 'Storefront',
        url: 'https://maplemill.vercel.app',
        intro: 'Open to everyone. Sign in as a dealer to see prices and place orders.',
        accounts: [{ role: 'Dealer', email: 'dealer@maplemill.demo', note: 'Trade pricing, cart, order history' }],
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
      'A separate messaging service for Twilio SMS: group broadcasts, scheduled sends, and multi-step sequences that start when someone joins a group.',
      'A live two-way inbox over Socket.io, with a polling fallback that picks up any reply whose webhook never arrived.',
      'Every send is logged before and after the Twilio call, and failed messages are rescheduled automatically.',
    ],
    stack: ['React', 'TypeScript', 'MobX', 'Node', 'Twilio', 'Socket.io', 'node-cron'],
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
  {
    id: 'kestrel',
    name: 'Kestrel',
    kind: 'Agency operations and client portal',
    summary:
      'The internal platform a software agency runs on: clients, projects, tasks, support tickets and the team\'s hours. Clients get their own portal to follow their projects and raise tickets.',
    built: [
      'Clock in and out with a live timer, and a per-person attendance history that admins can filter and export to Excel.',
      'Projects and tasks per client, with daily tasks that roll over each night if they are not finished.',
      'Support tickets raised by clients from a separate portal with its own login, with replies from both sides and resolution times tracked.',
      'Admin, manager and employee roles checked on the server: everyone outside admin only sees the projects, tasks and tickets assigned to them.',
    ],
    stack: ['React', 'TypeScript', 'MobX', 'Node', 'Express', 'MongoDB', 'node-cron'],
    host: 'kestrel-studio-app.vercel.app',
    shots: [
      { src: kProject, caption: 'Project tasks' },
      { src: kAttendance, caption: 'Attendance' },
      { src: kTickets, caption: 'Tickets' },
      { src: kPortal, caption: 'Client portal' },
    ],
    entries: [
      {
        label: 'Staff app',
        url: 'https://kestrel-studio-app.vercel.app/login',
        accounts: [
          { role: 'Admin', email: 'admin@kestrel.demo', note: 'Everything, including staff, roles and the audit log' },
          { role: 'Manager', email: 'manager@kestrel.demo', note: 'Projects, tasks, tickets and teams' },
          { role: 'Employee', email: 'employee@kestrel.demo', note: 'Own tasks and tickets, clock in and out' },
        ],
      },
      {
        label: 'Client portal',
        url: 'https://kestrel-clients.vercel.app/login',
        accounts: [{ role: 'Client', email: 'client@kestrel.demo', note: 'Their projects and support tickets' }],
      },
    ],
    note: 'Clocking in and out and moving tasks between statuses work. Everything else is read-only, and the data resets nightly.',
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
  panel?: string[]
  gallery?: Screenshot[]
}

export const otherWork: OtherProject[] = [
  {
    id: 'delivery',
    name: 'On-demand delivery platform',
    kind: 'Delivery, Canada',
    description:
      'Customer, driver and merchant apps with an admin panel. Live GPS tracking over Socket.io, a lock so two drivers can never claim the same order, driver ID checks, and split payments through Stripe Connect.',
    stack: ['React Native', 'Expo', 'Node', 'Socket.io', 'Stripe Connect'],
    panel: ['Customer app', 'Driver app', 'Merchant app', 'Merchant web', 'Admin panel', 'API and sockets'],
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
      'Multi-tenant platform for car dealerships where every dealership gets its own database. A WordPress plugin and public API put each dealer\'s inventory and lead forms on their own website.',
    stack: ['React', 'TypeScript', 'Node', 'MongoDB'],
    link: 'https://liquid.tamarind.cloud',
    cover: dealershipAdmin,
  },
  {
    id: 'carboys',
    name: 'The Car Boys',
    kind: 'Used car dealership, Canada',
    description:
      'Public website for a used car dealership in Mississauga. Live inventory with search and vehicle pages, finance applications, trade-in valuations, lead forms and a blog, all feeding the dealership\'s sales team.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'MobX'],
    link: 'https://www.thecarboys.ca',
    cover: carboysHome,
  },
  {
    id: 'automotive-crm',
    name: 'Automotive lead CRM',
    kind: 'Automotive, Australia',
    description:
      'Lead pipeline for a car-buying business, connected to Twilio, the Gmail API, Zoho Sign, AutoGrab vehicle data and Google Sheets. A separate service runs the SMS and email drip sequences.',
    stack: ['React', 'Node', 'Twilio', 'Gmail API', 'Zoho Sign'],
    panel: ['Twilio SMS', 'Gmail API', 'Zoho Sign', 'AutoGrab vehicle data', 'Google Sheets sync', 'Drip scheduler'],
  },
  {
    id: 'construction',
    name: 'Design Associates',
    kind: 'Architecture and design consultancy',
    description:
      'Next.js 15 site with separate desktop and mobile layouts, a careers portal with application tracking, and an admin panel whose uploads are converted with Sharp and FFmpeg.',
    stack: ['Next.js 15', 'Framer Motion', 'Node', 'FFmpeg'],
    link: 'https://designassociates.in',
    cover: constructionHome,
  },
  {
    id: 'dental',
    name: 'SmileDesign Dental',
    kind: 'Healthcare marketing',
    description:
      'Marketing site for a dental group, with a page for each clinic, treatment pages, and appointment requests through EmailJS with reCAPTCHA.',
    stack: ['React', 'TypeScript', 'Radix UI', 'Tailwind'],
    link: 'https://smiledesign.ca',
    linkNote: 'Canada and US only',
    cover: dentalHome,
  },
]
