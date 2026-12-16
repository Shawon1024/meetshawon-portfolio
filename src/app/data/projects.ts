export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  status:
    | "Completed"
    | "Active"
    | "In Progress"
    | "Planned";
  featured: boolean;
  technologies: string[];
  highlights: string[];
  href: string;
}

export const projects: Project[] = [
  {
    slug:
      "professional-portfolio",

    title:
      "Professional Portfolio Platform",

    summary:
      "A production-deployed cybersecurity portfolio and community platform with authentication, role-based access, blogging, moderation, monitoring, and a private Drive gateway.",

    description:
      "A full-stack professional platform built to showcase projects, skills, qualifications, and technical writing while demonstrating secure application architecture, operational monitoring, and production deployment.",

    image:
      "/projects/professional-portfolio/web-interface.png",

    status:
      "Active",

    featured:
      true,

    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Vercel",
      "Cloudflare",
      "Sentry",
    ],

    highlights: [
      "Authentication and user profiles",
      "Role-based admin and moderation",
      "Blog and community features",
      "Private Drive authentication gateway",
      "Production monitoring and backups",
    ],

    href:
      "/projects/professional-portfolio",
  },

  {
    slug:
      "private-cloud-infrastructure",

    title:
      "Self-Hosted Private Cloud Infrastructure",

    summary:
      "A completed NAS and private-cloud platform combining dedicated hardware, TrueNAS SCALE, mirrored ZFS storage, controlled user access, automated provisioning, and secure remote connectivity.",

    description:
      "A tested and operational self-hosted infrastructure project focused on resilient storage, user separation, secure remote access, automated storage provisioning, monitoring, documentation, and recovery planning.",

    image:
      "/projects/private-cloud-infrastructure/build-ready.png",

    status:
      "Completed",

    featured:
      true,

    technologies: [
      "TrueNAS SCALE",
      "ZFS",
      "Next.js",
      "Supabase",
      "Cloudflare",
      "HTTPS",
      "Linux",
    ],

    highlights: [
      "Healthy two-drive ZFS mirror",
      "Role-protected Drive gateway",
      "Automated isolated user storage",
      "Secure remote file access",
      "Monitoring and backup tasks",
    ],

    href:
      "/projects/private-cloud-infrastructure",
  },

  {
    slug:
      "cybersecurity-training-tracker",

    title:
      "Cybersecurity Training and Certification Tracker",

    summary:
      "A hosted compliance dashboard that evaluates employee qualification requirements, certification expiry, renewal history, and missing training using parameterised SQL reporting.",

    description:
      "A full-stack database project demonstrating relational modelling, historical credential preservation, date-sensitive compliance classification, server-side SQL reporting, secure read-only cloud access, and interactive filtering.",

    image:
      "/projects/cybersecurity-training-tracker/dashboard-renewal-demo.png",

    status:
      "Completed",

    featured:
      true,

    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MySQL",
      "TiDB Cloud",
      "Vercel",
      "SQL",
    ],

    highlights: [
      "Date-sensitive qualification status reporting",
      "Award and renewal history preservation",
      "Missing-requirement detection with SQL LEFT JOIN",
      "Read-only hosted database access over TLS",
      "Interactive search and compliance filters",
    ],

    href:
      "/projects/cybersecurity-training-tracker",
  },

  {
    slug:
      "cybersecurity-home-lab",

    title:
      "Cybersecurity Home Lab",

    summary:
      "A developing lab environment for structured learning in Linux, networking, virtualisation, security tools, and authorised ethical-hacking exercises.",

    description:
      "A dedicated learning environment designed for controlled cybersecurity practice, technical experiments, documentation, and the gradual development of practical security skills.",

    image:
      "/projects/placeholder.jpg",

    status:
      "In Progress",

    featured:
      true,

    technologies: [
      "Kali Linux",
      "Virtual Machines",
      "Linux",
      "Networking",
      "Nmap",
      "Wireshark",
    ],

    highlights: [
      "Dedicated practice workstation",
      "Isolated virtual-lab design",
      "Linux and networking development",
      "Authorised security exercises planned",
      "Documented learning process",
    ],

    href:
      "/projects/cybersecurity-home-lab",
  },
];