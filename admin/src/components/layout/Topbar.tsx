import { ArrowRight, ChevronDown, ExternalLink, LogOut, Menu, Search, X } from 'lucide-react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/useAuth'
import { adminNav } from '../../data/navigation'
import { cn } from '../../utils/cn'
import { initials } from '../../utils/format'

// Bar across the top of every admin page, styled after the SaveYoo HR portal:
// menu button (mobile), quick page search (Ctrl/⌘ + K), and the admin menu.

interface TopbarProps {
  isMenuOpen: boolean
  onMenuClick: () => void
}

const WEBSITE_URL = import.meta.env.VITE_WEBSITE_URL ?? 'http://localhost:5173'

// Closes a popup when the user clicks outside it.
function useClickOutside(ref: React.RefObject<HTMLElement | null>, onOutside: () => void) {
  useEffect(() => {
    const handle = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) onOutside()
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [ref, onOutside])
}

export default function Topbar({ isMenuOpen, onMenuClick }: TopbarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 shadow-2xs select-none sm:px-6">
      <div className="flex max-w-90 flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="shrink-0 rounded-lg p-1.5 text-slate-800 transition-colors hover:bg-slate-100 lg:hidden"
          aria-label="Open menu"
          aria-controls="admin-sidebar"
          aria-expanded={isMenuOpen}
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
        <QuickSearch />
      </div>
      <AccountMenu />
    </header>
  )
}

// ---------- Quick page search ----------

function QuickSearch() {
  const navigate = useNavigate()
  const listId = useId()
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  useClickOutside(containerRef, () => setIsOpen(false))

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? adminNav.filter((item) => item.label.toLowerCase().includes(q)) : adminNav
  }, [query])

  // Ctrl/⌘ + K focuses the search box from anywhere.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        inputRef.current?.focus()
        setIsOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const go = (to: string) => {
    setIsOpen(false)
    setQuery('')
    inputRef.current?.blur()
    navigate(to)
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (matches[0]) go(matches[0].to)
        }}
        className="flex w-full items-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-3 py-1.5 shadow-2xs transition-all focus-within:border-brand-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-100"
      >
        <Search className="size-4 shrink-0 text-slate-700" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-label="Search admin pages"
          aria-expanded={isOpen}
          aria-controls={listId}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setIsOpen(true)
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setIsOpen(false)
              inputRef.current?.blur()
            }
          }}
          placeholder="Search pages..."
          className="w-full bg-transparent text-xs font-semibold text-ink placeholder:text-slate-700 focus:outline-none"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('')
              inputRef.current?.focus()
            }}
            className="shrink-0 rounded-full p-0.5 text-slate-600 hover:bg-slate-200 hover:text-ink"
            aria-label="Clear search"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        ) : (
          <kbd className="hidden shrink-0 rounded-md border border-slate-300 bg-white px-1.5 py-0.5 text-[9px] font-extrabold text-slate-800 shadow-2xs lg:inline-flex">
            Ctrl K
          </kbd>
        )}
      </form>

      {isOpen && (
        <div className="absolute top-full left-0 z-50 mt-2 w-full overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-2xl sm:w-90">
          <p className="border-b border-slate-200 bg-slate-50 px-3.5 py-2 text-[11px] font-bold text-slate-800">
            {query ? `Results for "${query}"` : 'Quick navigation'}
          </p>
          <ul id={listId} role="listbox" aria-label="Admin pages" className="max-h-80 space-y-1 overflow-y-auto p-2">
            {matches.map(({ label, to, icon: Icon }) => (
              <li key={to} role="option" aria-selected={false}>
                <button
                  type="button"
                  onClick={() => go(to)}
                  className="group flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 transition-colors hover:bg-slate-100/80"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="flex size-6 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-800 transition-colors group-hover:bg-brand-100 group-hover:text-brand-600">
                      <Icon className="size-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold text-ink group-hover:text-brand-600">{label}</span>
                  </span>
                  <ArrowRight className="size-3.5 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:text-brand-600" aria-hidden="true" />
                </button>
              </li>
            ))}
            {matches.length === 0 && (
              <li className="p-6 text-center text-xs font-bold text-ink">No pages match "{query}"</li>
            )}
          </ul>
        </div>
      )}
    </div>
  )
}

// ---------- Admin account menu ----------

function AccountMenu() {
  const { admin, logout } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  useClickOutside(menuRef, () => setIsOpen(false))
  const name = admin?.name ?? 'Admin'

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return (
    <div ref={menuRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className="flex cursor-pointer items-center gap-2.5 rounded-full p-1 transition-colors hover:bg-slate-100"
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-brand-300 bg-brand-200 text-xs font-black text-brand-900 shadow-2xs">
          {initials(name)}
        </span>
        <span className="hidden text-left leading-tight sm:block">
          <span className="block text-xs font-bold text-ink">{admin?.email}</span>
          <span className="block text-[11px] font-extrabold text-slate-800">Admin</span>
        </span>
        <ChevronDown className={cn('size-3.5 text-slate-800 transition-transform', isOpen && 'rotate-180')} aria-hidden="true" />
      </button>

      {isOpen && (
        <div role="menu" className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-300 bg-white py-1.5 shadow-xl">
          <div className="border-b border-slate-100 px-4 py-2">
            <p className="text-xs font-bold text-ink">{name}</p>
            <p className="truncate text-[10px] font-semibold text-slate-700">{admin?.email}</p>
          </div>
          <a
            role="menuitem"
            href={WEBSITE_URL}
            target="_blank"
            rel="noreferrer"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-slate-800 transition-colors hover:bg-brand-50 hover:text-brand-600"
          >
            <ExternalLink className="size-4 text-slate-700" aria-hidden="true" />
            View website
          </a>
          <button
            role="menuitem"
            type="button"
            onClick={() => {
              setIsOpen(false)
              void logout()
            }}
            className="flex w-full cursor-pointer items-center gap-2.5 border-t border-slate-100 px-4 py-2 text-xs font-bold text-red-600 transition-colors hover:bg-red-50"
          >
            <LogOut className="size-4" aria-hidden="true" />
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}
