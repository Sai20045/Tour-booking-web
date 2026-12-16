import { Compass, ExternalLink, LogOut, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../../auth/useAuth'
import { adminNavSections } from '../../data/navigation'
import { cn } from '../../utils/cn'
import { initials } from '../../utils/format'

// Left navigation, styled after the SaveYoo HR portal: white panel, uppercase
// section headings, orange-tinted active link and the signed-in admin at the bottom.
// Always visible on large screens; on smaller screens it slides in as a drawer.

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

// The customer website runs on its own dev server (see website/vite.config.ts).
const WEBSITE_URL = import.meta.env.VITE_WEBSITE_URL ?? 'http://localhost:5173'

const linkBase = 'flex items-center gap-3 rounded-xl border px-3 py-2 text-xs font-semibold transition-all duration-150'
const linkIdle = 'border-transparent text-slate-700 hover:bg-brand-50/60 hover:text-brand-700'
const linkActive = 'border-brand-200 bg-[#FFF8F3] font-bold text-brand-700 shadow-2xs'

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { admin, logout } = useAuth()

  return (
    <>
      {/* Dimmed backdrop behind the mobile drawer */}
      <div
        className={cn(
          'fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-xs transition-opacity lg:hidden',
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        id="admin-sidebar"
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-slate-100 bg-white shadow-2xs transition-transform duration-200 select-none',
          'lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        {/* Logo + portal name */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100 px-4">
          <Link to="/" onClick={onClose} className="flex items-center gap-2.5" aria-label="Your Trip Admin home">
            <span className="flex size-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-md shadow-orange-500/20">
              <Compass className="size-5" aria-hidden="true" />
            </span>
            <span className="text-base font-black tracking-tight text-ink">Your Trip</span>
            <span className="border-l border-slate-200 pl-2.5 text-sm font-bold text-ink">Admin</span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-700 hover:bg-slate-100 hover:text-ink lg:hidden"
            aria-label="Close menu"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Admin" className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {adminNavSections.map((section) => (
            <div key={section.heading} className="space-y-1">
              <p className="mb-1.5 px-3 text-[11px] font-black tracking-wider text-slate-800 uppercase">
                {section.heading}
              </p>
              {section.items.map(({ label, to, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={onClose}
                  className={({ isActive }) => cn(linkBase, isActive ? linkActive : linkIdle)}
                >
                  {({ isActive }) => (
                    <>
                      <Icon className={cn('size-4 shrink-0', isActive ? 'text-brand-600' : 'text-slate-700')} aria-hidden="true" />
                      <span className="truncate">{label}</span>
                    </>
                  )}
                </NavLink>
              ))}
              {section.heading === 'Website' && (
                <a href={WEBSITE_URL} target="_blank" rel="noreferrer" className={cn(linkBase, linkIdle)}>
                  <ExternalLink className="size-4 shrink-0 text-slate-700" aria-hidden="true" />
                  View website
                </a>
              )}
            </div>
          ))}
        </nav>

        {/* Signed-in admin */}
        <div className="border-t border-slate-100 bg-white p-3">
          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-brand-300 bg-brand-200 text-xs font-extrabold text-brand-900">
                {initials(admin?.name ?? 'Admin')}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-ink">{admin?.email ?? 'Admin'}</p>
                <p className="text-[11px] font-bold text-slate-800">Admin</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => void logout()}
              className="cursor-pointer rounded-lg p-1.5 text-slate-700 transition-colors hover:bg-red-50 hover:text-red-600"
              title="Sign out"
              aria-label="Sign out"
            >
              <LogOut className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
