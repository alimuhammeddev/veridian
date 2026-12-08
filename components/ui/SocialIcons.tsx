import { site } from "@/lib/site";

const paths: Record<(typeof site.social)[number]["icon"], React.ReactNode> = {
  linkedin: (
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h3.96V21H3V9.75Zm6.44 0h3.8v1.54h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.64 4.74 6.07V21h-3.96v-5.06c0-1.2-.02-2.76-1.68-2.76-1.69 0-1.95 1.32-1.95 2.67V21H9.44V9.75Z" />
  ),
  instagram: (
    <path d="M12 2.8c3 0 3.36.01 4.54.07 1.1.05 1.7.23 2.1.39.52.2.9.45 1.3.85.4.4.64.77.85 1.3.15.4.34 1 .39 2.1.05 1.18.07 1.54.07 4.54s-.02 3.36-.07 4.54c-.05 1.1-.24 1.7-.39 2.1-.2.52-.45.9-.85 1.3-.4.4-.78.64-1.3.85-.4.15-1 .34-2.1.39-1.18.05-1.54.07-4.54.07s-3.36-.02-4.54-.07c-1.1-.05-1.7-.24-2.1-.39-.52-.2-.9-.45-1.3-.85-.4-.4-.64-.78-.85-1.3-.15-.4-.34-1-.39-2.1C2.81 15.36 2.8 15 2.8 12s.01-3.36.07-4.54c.05-1.1.24-1.7.39-2.1.2-.53.45-.9.85-1.3.4-.4.78-.65 1.3-.85.4-.16 1-.34 2.1-.39C8.64 2.81 9 2.8 12 2.8Zm0 4.68a4.52 4.52 0 1 0 0 9.04 4.52 4.52 0 0 0 0-9.04Zm0 7.45a2.93 2.93 0 1 1 0-5.86 2.93 2.93 0 0 1 0 5.86Zm4.7-8.69a1.06 1.06 0 1 0 0 2.12 1.06 1.06 0 0 0 0-2.12Z" />
  ),
  x: (
    <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.18h1.7L7.4 4.73H5.58l11.09 14.45Z" />
  ),
};

export function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {site.social.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Veridian on ${s.label} (opens in a new tab)`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory/80 transition-colors duration-500 hover:border-sage hover:bg-sage hover:text-evergreen"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              {paths[s.icon]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
