export type NavItem = {
  label: string
  href: string
}

export type Stat = {
  value: string
  label: string
}

export type StackItem = {
  title: string
  description: string
  tags: string[]
  accent: string
}

export type ProjectItem = {
  title: string
  summary: string
  metrics: string
  links: string[]
  gradient: string
}

export type TimelineItem = {
  period: string
  title: string
  company: string
  description: string
  align: 'left' | 'right'
}

export const navItems: NavItem[] = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#stack' },
  { label: 'Experience', href: '#journey' },
  { label: 'About', href: '#about' },
]

export const stats: Stat[] = [
  { value: '60+', label: 'Projects shipped' },
  { value: '14k', label: 'Commits this year' },
  { value: '99.9', label: 'Uptime mentality' },
  { value: '08', label: 'Open source contributions' },
]

export const stackItems: StackItem[] = [
  {
    title: 'Frontend Mastery',
    description: 'Responsive, conversion-focused interfaces with clean architecture.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    accent: 'from-violet-500/25 to-sky-400/10',
  },
  {
    title: 'Backend Core',
    description: 'Stable APIs, auth flows, job queues, and maintainable services.',
    tags: ['Node.js', 'NestJS', 'Prisma', 'PostgreSQL'],
    accent: 'from-sky-500/20 to-emerald-400/10',
  },
  {
    title: 'SQL Server',
    description: 'Relational data design, indexing, and query optimization.',
    tags: ['Schema', 'Stored Proc', 'Tuning'],
    accent: 'from-indigo-500/20 to-violet-500/10',
  },
  {
    title: 'Deployment',
    description: 'Dockerized releases, CI/CD, and cloud-ready delivery.',
    tags: ['Docker', 'Vercel', 'GitHub Actions'],
    accent: 'from-cyan-400/20 to-violet-500/10',
  },
  {
    title: 'UI Systems',
    description: 'Design tokens, reusable components, and scalable UI foundations.',
    tags: ['Design System', 'Accessibility', 'Figma'],
    accent: 'from-pink-500/20 to-violet-500/10',
  },
]

export const projects: ProjectItem[] = [
  {
    title: 'Nexus ERP',
    summary: 'Enterprise dashboard for warehouse, finance, and internal workflows with real-time reporting.',
    metrics: 'Reduced report time by 43% across operations.',
    links: ['Case Study', 'Live Demo'],
    gradient: 'from-cyan-500/30 via-sky-500/10 to-transparent',
  },
  {
    title: 'Shield Auth',
    summary: 'Authentication platform with RBAC, SSO-ready flows, and audit visibility for admin teams.',
    metrics: 'Cut support tickets by 31% after launch.',
    links: ['GitHub', 'System Design'],
    gradient: 'from-violet-500/30 via-fuchsia-500/12 to-transparent',
  },
  {
    title: 'VividUI Library',
    summary: 'Reusable UI kit for product squads shipping faster with consistent visual language.',
    metrics: 'Saved 120+ implementation hours per quarter.',
    links: ['Storybook', 'Documentation'],
    gradient: 'from-rose-500/26 via-orange-400/12 to-transparent',
  },
]

export const timeline: TimelineItem[] = [
  {
    period: '2024 - Present',
    title: 'Senior Frontend Engineer',
    company: 'TechFlow Studio',
    description:
      'Leading reusable UI architecture, performance budgets, and product-facing frontends for B2B platforms.',
    align: 'left',
  },
  {
    period: '2021 - 2024',
    title: 'Fullstack Developer',
    company: 'Nova Digital',
    description:
      'Built internal systems, customer portals, and backend services with React, Node.js, and SQL Server.',
    align: 'right',
  },
  {
    period: '2018 - 2021',
    title: 'Software Engineer',
    company: 'Freelance / Agency',
    description:
      'Delivered portfolio sites, landing pages, and admin dashboards for startups and SMEs.',
    align: 'left',
  },
]
