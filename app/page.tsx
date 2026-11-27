import Image from 'next/image'
import { title } from 'process'

const profile = {
  name: 'Yusuf Olamilekan Oyedele',
  role: 'Cloud Engineer',
  intro:
    'I design, automate and operate reliable infrastructure on AWS. I focus on infrastructure as code, serverless architectures and secure, cost-efficient systems.',
  photo: "/ola.jpg",
}

const links = [
  { label: 'GitHub', href: 'https://github.com/olami24-tech' },
  { label: 'Email', href: 'mailto:your.email@ola@olaitservices.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yusuf-oyedele-olamilekan' },
  { label: 'Projects', href: '#projects' },
]

const projects = [
  {
      title: 'AWS Infrastructure CI/CD Pipeline',
    description:
      'Built a GitHub Actions pipeline that validates CloudFormation templates on pull requests and deploys AWS stack updates after merging changes...',
    tags: ['CloudFormation', 'GitHub Actions', 'IAM', 'S3'],
    href: 'https://github.com/olami24-tech/Aws-cicd-pipeline',
  },
  {
    title: 'Tech Health Infrastructure Migration',
    description:
      '	Designed an AWS migration for legacy infrastructure using VPC, EC2 and RDS.',
    tags: ['VPC', 'AWS CDK', 'CloudFormation', 'EC2', 'RDS', 'S3'],
    href: 'https://github.com/olami24-tech/techhealth-migration',
  },
  {
    title: 'StartupCo AWS IAM Security',
    description:
      '	Used Terraform and CloudFormation to implement role-based access, least privilege and MFA in AWS.',
    tags: ['IAM', 'CloudFormation', 'Terraform', 'RBAC', 'MFA'],
    href: 'https://github.com/olami24-tech/startupco-aws-iam-security',
  },
]

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  )
}

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#EAF4FF] via-[#F3F8FF] to-[#FBFDFF] text-slate-700">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-5 py-16 sm:gap-20 sm:px-6 sm:py-28">
        <header className="flex flex-col items-center gap-6 text-center mx-auto max-w-2xl">
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={128}
            height={128}
            priority
            className="size-28 rounded-full border-4 border-white object-cover shadow-lg shadow-blue-900/10 sm:size-32"
          />

          <div className="flex flex-col gap-2">
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-[#0B2545] sm:text-4xl">
              {profile.name}
            </h1>
            <p className="text-sm font-medium uppercase tracking-widest text-blue-700">
              {profile.role}
            </p>
          </div>

          <p className="max-w-md text-pretty leading-relaxed text-slate-600">{profile.intro}</p>

          <nav aria-label="Profile links">
            <ul className="flex flex-wrap items-center justify-center gap-3">
              {links.map((link) => {
                const isExternal = link.href.startsWith('http')
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group inline-flex items-center gap-1.5 rounded-full bg-blue-700 px-5 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-900/10 transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      {link.label}
                      {isExternal && <ArrowIcon />}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        </header>

        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="flex scroll-mt-12 flex-col gap-6"
        >
          <h2
            id="projects-heading"
            className="text-sm font-semibold uppercase tracking-widest text-[#0B2545]"
          >
            AWS Projects
          </h2>

          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {projects.map((project) => (
              <li key={project.title}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col gap-4 rounded-2xl border border-[#CFE3F7] bg-white p-6 shadow-sm shadow-blue-900/5 transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md hover:shadow-blue-900/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-semibold text-[#0B2545]">{project.title}</h3>
                    <span className="text-blue-700">
                      <ArrowIcon />
                      <span className="sr-only">(opens in a new tab)</span>
                    </span>
                  </div>
                  <p className="text-pretty text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>
                  <ul className="mt-auto flex flex-wrap gap-2" aria-label="Technologies">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-[#EAF4FF] px-2.5 py-1 text-xs font-medium text-blue-800"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <footer className="border-t border-[#CFE3F7] pt-8 text-center text-sm text-slate-500">
          © 2026 {profile.name}
        </footer>
      </div>
    </main>
  )
}
