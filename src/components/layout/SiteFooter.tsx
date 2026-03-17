import { Github, Instagram } from 'lucide-react'

// SVGs custom para Apple Music y YouTube Music
function AppleMusicIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23.994 6.124a9.23 9.23 0 0 0-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 0 0-1.877-.726 10.496 10.496 0 0 0-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026C4.786.07 4.043.15 3.34.428 2.004.958 1.04 1.88.475 3.208a5.485 5.485 0 0 0-.32 1.223c-.068.368-.096.75-.113 1.12-.003.053-.01.1-.013.15v13.838c.01.152.017.303.026.456.06.765.154 1.52.49 2.21.54 1.094 1.388 1.853 2.51 2.32.48.198.978.29 1.487.35.65.077 1.3.1 1.953.1h11.294c.545 0 1.09-.02 1.633-.07.65-.06 1.293-.17 1.893-.46a4.962 4.962 0 0 0 2.39-2.39c.29-.6.4-1.24.46-1.89.05-.543.07-1.088.07-1.632V7.333c0-.404-.016-.807-.05-1.21zm-6.55 9.24c0 .51-.23.96-.62 1.28-.37.3-.82.44-1.29.43-.48-.01-.95-.17-1.32-.47-.37-.3-.62-.74-.67-1.22-.05-.48.1-.97.41-1.33.32-.37.78-.59 1.28-.62.37-.02.74.05 1.07.22V7.93l-5.24 1.52v5.88c0 .51-.23.97-.63 1.29-.37.3-.83.44-1.3.43-.48-.01-.96-.17-1.33-.47-.37-.3-.62-.74-.67-1.22-.05-.48.1-.97.41-1.33.32-.37.78-.59 1.28-.62.37-.02.74.05 1.07.22V8.44l6.55-1.9v8.82z" />
    </svg>
  )
}

function YouTubeMusicIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.108V8.868l5.832 3.12-5.832 3.12z" />
    </svg>
  )
}

const SOCIAL_LINKS = [
  { href: '#', label: 'Instagram', icon: <Instagram size={18} /> },
  { href: '#', label: 'GitHub', icon: <Github size={18} /> },
  { href: '#', label: 'Apple Music', icon: <AppleMusicIcon /> },
  { href: '#', label: 'YouTube Music', icon: <YouTubeMusicIcon /> },
]

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-border/30 pb-10 pt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Nombre grande — Big Type */}
        <p
          className="font-display font-bold leading-none text-foreground/90 select-none"
          style={{ fontSize: 'clamp(4rem, 12vw, 14rem)' }}
          aria-label="nowarspace"
        >
          nowarspace
        </p>

        {/* Línea inferior */}
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Filip Nowar
          </span>

          <div className="flex items-center gap-5">
            {SOCIAL_LINKS.map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
